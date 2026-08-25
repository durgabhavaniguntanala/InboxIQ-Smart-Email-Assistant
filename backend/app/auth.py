import os

# Allow OAuth over HTTP during local development.
# This is only needed because your frontend is running on localhost.
os.environ["OAUTHLIB_INSECURE_TRANSPORT"] = "1"

from fastapi import APIRouter, Request
from fastapi.responses import RedirectResponse, HTMLResponse
from google_auth_oauthlib.flow import Flow
from googleapiclient.discovery import build


router = APIRouter()


# ============================================================
# TEMPORARY GMAIL CREDENTIAL STORAGE
# ============================================================
# This works for your current single-user/demo deployment.
# For a real multi-user production application, move these
# credentials to a proper database/session-based system.

credentials_store = {}


# ============================================================
# GMAIL PERMISSIONS
# ============================================================

SCOPES = [
    "https://www.googleapis.com/auth/gmail.readonly"
]


# ============================================================
# GOOGLE CREDENTIALS FILE
# ============================================================

BASE_DIR = os.path.dirname(
    os.path.dirname(
        os.path.abspath(__file__)
    )
)

CREDENTIALS_FILE = os.path.join(
    BASE_DIR,
    "credentials.json"
)


# ============================================================
# URL CONFIGURATION
# ============================================================

# IMPORTANT:
# This MUST exactly match the Redirect URI configured in
# Google Cloud Console.

REDIRECT_URI = (
    "https://inboxiq-backend-6ybk.onrender.com/auth/callback"
)


# ------------------------------------------------------------
# CURRENTLY TESTING:
# React frontend is running locally.
# ------------------------------------------------------------

FRONTEND_HOME = "https://inbox-iq-smart-email-assistant-ten.vercel.app"

FRONTEND_DASHBOARD = (
    "https://inbox-iq-smart-email-assistant-ten.vercel.app/dashboard"
)


# ============================================================
# GOOGLE LOGIN
# ============================================================

@router.get("/login")
def login(request: Request):

    try:

        # ----------------------------------------------------
        # Check credentials file
        # ----------------------------------------------------

        if not os.path.exists(CREDENTIALS_FILE):

            print("========================================")
            print("CREDENTIALS FILE NOT FOUND")
            print("Expected location:")
            print(CREDENTIALS_FILE)
            print("========================================")

            return {
                "error": "Google credentials file not found.",
                "details": CREDENTIALS_FILE
            }


        # ----------------------------------------------------
        # Create Google OAuth flow
        # ----------------------------------------------------

        flow = Flow.from_client_secrets_file(
            CREDENTIALS_FILE,
            scopes=SCOPES,
            redirect_uri=REDIRECT_URI
        )


        # ----------------------------------------------------
        # Generate Google authorization URL
        # ----------------------------------------------------

        authorization_url, state = (
            flow.authorization_url(
                access_type="offline",
                include_granted_scopes="true",
                prompt="consent"
            )
        )


        # ----------------------------------------------------
        # Save OAuth state in session
        # ----------------------------------------------------

        request.session["oauth_state"] = state

        request.session["code_verifier"] = (
            flow.code_verifier
        )


        print()
        print("========================================")
        print("GOOGLE LOGIN STARTED")
        print("========================================")
        print("OAuth state:", state)
        print(
            "Code verifier saved:",
            bool(flow.code_verifier)
        )
        print("Redirect URI:")
        print(REDIRECT_URI)
        print("========================================")
        print()


        # ----------------------------------------------------
        # Redirect user to Google
        # ----------------------------------------------------

        return RedirectResponse(
            authorization_url,
            status_code=302
        )


    except Exception as e:

        print()
        print("========================================")
        print("GOOGLE LOGIN START ERROR")
        print("========================================")
        print(str(e))
        print("========================================")
        print()

        return {
            "error": "Unable to start Google login.",
            "details": str(e)
        }


# ============================================================
# GOOGLE CALLBACK
# ============================================================

@router.get("/callback")
def callback(request: Request):

    print()
    print("========================================")
    print("GOOGLE CALLBACK RECEIVED")
    print("========================================")


    # ========================================================
    # CHECK IF ALREADY AUTHENTICATED
    # ========================================================

    if (
        request.session.get("authenticated")
        and credentials_store.get("gmail")
    ):

        print("User already authenticated.")
        print("Redirecting directly to dashboard.")

        return RedirectResponse(
            url=FRONTEND_DASHBOARD,
            status_code=303
        )


    # ========================================================
    # GET GOOGLE PARAMETERS
    # ========================================================

    google_state = request.query_params.get(
        "state"
    )

    google_error = request.query_params.get(
        "error"
    )


    print(
        "State received from Google:",
        google_state
    )


    # ========================================================
    # GOOGLE RETURNED AN ERROR
    # ========================================================

    if google_error:

        print(
            "Google returned error:",
            google_error
        )

        return RedirectResponse(
            url=FRONTEND_HOME,
            status_code=303
        )


    # ========================================================
    # STATE MUST EXIST
    # ========================================================

    if not google_state:

        print("No state received from Google.")

        return RedirectResponse(
            url=FRONTEND_HOME,
            status_code=303
        )


    # ========================================================
    # GET OAUTH INFORMATION FROM SESSION
    # ========================================================

    saved_state = request.session.get(
        "oauth_state"
    )

    code_verifier = request.session.get(
        "code_verifier"
    )


    print(
        "Saved session state:",
        saved_state
    )

    print(
        "Code verifier exists:",
        bool(code_verifier)
    )


    # ========================================================
    # SESSION MISSING
    # ========================================================

    if not saved_state or not code_verifier:

        print(
            "OAuth session missing or expired."
        )

        return RedirectResponse(
            url=FRONTEND_HOME,
            status_code=303
        )


    # ========================================================
    # CHECK STATE
    # ========================================================

    if google_state != saved_state:

        print("STATE MISMATCH!")

        return RedirectResponse(
            url=FRONTEND_HOME,
            status_code=303
        )


    # ========================================================
    # EXCHANGE GOOGLE AUTHORIZATION CODE
    # ========================================================

    try:

        # ----------------------------------------------------
        # Create OAuth flow again
        # ----------------------------------------------------

        flow = Flow.from_client_secrets_file(
            CREDENTIALS_FILE,
            scopes=SCOPES,
            state=saved_state,
            redirect_uri=REDIRECT_URI
        )


        # ----------------------------------------------------
        # Restore PKCE verifier
        # ----------------------------------------------------

        flow.code_verifier = code_verifier


        # ----------------------------------------------------
        # Exchange authorization code for tokens
        # ----------------------------------------------------

        flow.fetch_token(
            authorization_response=str(
                request.url
            )
        )


        credentials = flow.credentials


        # ====================================================
        # SAVE GMAIL CREDENTIALS
        # ====================================================

        credentials_store["gmail"] = credentials


        # ====================================================
        # CONNECT TO GMAIL
        # ====================================================

        service = build(
            "gmail",
            "v1",
            credentials=credentials
        )


        # ====================================================
        # GET GMAIL PROFILE
        # ====================================================

        profile = (
            service
            .users()
            .getProfile(
                userId="me"
            )
            .execute()
        )


        email = profile.get(
            "emailAddress"
        )

        messages_total = profile.get(
            "messagesTotal",
            0
        )

        threads_total = profile.get(
            "threadsTotal",
            0
        )


        # ====================================================
        # SAVE AUTHENTICATION STATE
        # ====================================================

        request.session["user_email"] = email

        request.session["authenticated"] = True


        # ====================================================
        # REMOVE TEMPORARY OAUTH DATA
        # ====================================================

        request.session.pop(
            "oauth_state",
            None
        )

        request.session.pop(
            "code_verifier",
            None
        )


        print()
        print("========================================")
        print("GOOGLE LOGIN SUCCESSFUL")
        print("========================================")
        print("Email:", email)
        print("Messages:", messages_total)
        print("Threads:", threads_total)
        print("Authenticated:", True)
        print("========================================")
        print()


        # ====================================================
        # REDIRECT TO FRONTEND DASHBOARD
        # ====================================================
        #
        # location.replace() prevents the OAuth callback URL
        # from remaining as the active browser URL.
        #

        html = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <title>InboxIQ - Login Successful</title>
            <meta
                http-equiv="Cache-Control"
                content="no-store"
            >
        </head>

        <body>
            <p>Login successful. Redirecting...</p>

            <script>
                window.location.replace(
                    "{FRONTEND_DASHBOARD}"
                );
            </script>
        </body>
        </html>
        """


        response = HTMLResponse(
            content=html,
            status_code=200
        )


        # ----------------------------------------------------
        # Prevent OAuth callback caching
        # ----------------------------------------------------

        response.headers[
            "Cache-Control"
        ] = "no-store"

        response.headers[
            "Pragma"
        ] = "no-cache"

        response.headers[
            "Expires"
        ] = "0"


        return response


    # ========================================================
    # GOOGLE AUTHENTICATION ERROR
    # ========================================================

    except Exception as e:

        print()
        print("========================================")
        print("GOOGLE LOGIN ERROR")
        print("========================================")
        print(str(e))
        print("========================================")
        print()


        # ----------------------------------------------------
        # Remove temporary OAuth information
        # ----------------------------------------------------

        request.session.pop(
            "oauth_state",
            None
        )

        request.session.pop(
            "code_verifier",
            None
        )


        # ----------------------------------------------------
        # Return to landing page
        # ----------------------------------------------------

        return RedirectResponse(
            url=FRONTEND_HOME,
            status_code=303
        )


# ============================================================
# CHECK AUTHENTICATION STATUS
# ============================================================

@router.get("/status")
def auth_status(request: Request):

    authenticated = (
        request.session.get(
            "authenticated",
            False
        )
        and credentials_store.get(
            "gmail"
        ) is not None
    )


    return {
        "authenticated": authenticated,
        "user_email": request.session.get(
            "user_email"
        )
    }


# ============================================================
# LOGOUT
# ============================================================

@router.get("/logout")
def logout(request: Request):

    print()
    print("========================================")
    print("LOGGING OUT USER")
    print("========================================")


    # --------------------------------------------------------
    # Remove Gmail credentials
    # --------------------------------------------------------

    credentials_store.pop(
        "gmail",
        None
    )


    # --------------------------------------------------------
    # Clear complete session
    # --------------------------------------------------------

    request.session.clear()


    print("Gmail credentials cleared.")
    print("Session cleared.")
    print("User logged out.")
    print("========================================")
    print()


    # --------------------------------------------------------
    # Redirect to landing page
    # --------------------------------------------------------

    response = RedirectResponse(
        url=FRONTEND_HOME,
        status_code=303
    )


    # --------------------------------------------------------
    # Prevent caching
    # --------------------------------------------------------

    response.headers[
        "Cache-Control"
    ] = "no-store"

    response.headers[
        "Pragma"
    ] = "no-cache"

    response.headers[
        "Expires"
    ] = "0"


    return response