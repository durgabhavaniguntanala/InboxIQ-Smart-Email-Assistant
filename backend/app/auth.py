import os

# Allow OAuth over localhost HTTP during development
os.environ["OAUTHLIB_INSECURE_TRANSPORT"] = "1"

from fastapi import APIRouter, Request
from fastapi.responses import RedirectResponse, HTMLResponse
from google_auth_oauthlib.flow import Flow
from googleapiclient.discovery import build


router = APIRouter()


# ============================================================
# TEMPORARY CREDENTIAL STORAGE
# ============================================================
# NOTE:
# This is okay for local/single-user development.
# Later this should be replaced with database/session-based
# credential storage for multiple users.

credentials_store = {}


# ============================================================
# GMAIL PERMISSION
# ============================================================

SCOPES = [
    "https://www.googleapis.com/auth/gmail.readonly"
]


# ============================================================
# CREDENTIALS FILE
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
# URLS
# ============================================================

REDIRECT_URI = "https://inboxiq-backend-6ybk.onrender.com/auth/callback"

FRONTEND_HOME = "http://localhost:5173/"

FRONTEND_DASHBOARD = "http://localhost:5173/dashboard"


# ============================================================
# GOOGLE LOGIN
# ============================================================

@router.get("/login")
def login(request: Request):

    try:

        flow = Flow.from_client_secrets_file(
            CREDENTIALS_FILE,
            scopes=SCOPES,
            redirect_uri=REDIRECT_URI
        )

        authorization_url, state = flow.authorization_url(
            access_type="offline",
            include_granted_scopes="true",
            prompt="consent"
        )

        # ----------------------------------------------------
        # SAVE OAUTH INFORMATION IN SESSION
        # ----------------------------------------------------

        request.session["oauth_state"] = state

        request.session["code_verifier"] = flow.code_verifier

        print()
        print("========================================")
        print("GOOGLE LOGIN STARTED")
        print("========================================")
        print("OAuth state:", state)
        print(
            "Code verifier saved:",
            bool(flow.code_verifier)
        )
        print("========================================")
        print()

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

    # --------------------------------------------------------
    # CHECK IF USER IS ALREADY AUTHENTICATED
    # --------------------------------------------------------
    #
    # This is important when the browser accidentally reaches
    # the callback again.
    #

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


    # --------------------------------------------------------
    # GET STATE FROM GOOGLE
    # --------------------------------------------------------

    google_state = request.query_params.get("state")

    print(
        "State received from Google:",
        google_state
    )

    # --------------------------------------------------------
    # CHECK GOOGLE ERROR
    # --------------------------------------------------------

    google_error = request.query_params.get("error")

    if google_error:

        print(
            "Google returned error:",
            google_error
        )

        return RedirectResponse(
            url=FRONTEND_HOME,
            status_code=303
        )


    if not google_state:

        return RedirectResponse(
            url=FRONTEND_HOME,
            status_code=303
        )


    # --------------------------------------------------------
    # GET STATE FROM SESSION
    # --------------------------------------------------------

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


    # --------------------------------------------------------
    # SESSION MISSING
    # --------------------------------------------------------

    if not saved_state or not code_verifier:

        print(
            "OAuth session missing or expired."
        )

        # IMPORTANT:
        # Do NOT show an OAuth error page.
        #
        # Redirect to home instead.
        #

        return RedirectResponse(
            url=FRONTEND_HOME,
            status_code=303
        )


    # --------------------------------------------------------
    # STATE MATCH
    # --------------------------------------------------------

    if google_state != saved_state:

        print("STATE MISMATCH!")

        return RedirectResponse(
            url=FRONTEND_HOME,
            status_code=303
        )


    # --------------------------------------------------------
    # GOOGLE AUTHENTICATION
    # --------------------------------------------------------

    try:

        flow = Flow.from_client_secrets_file(
            CREDENTIALS_FILE,
            scopes=SCOPES,
            state=saved_state,
            redirect_uri=REDIRECT_URI
        )


        # ----------------------------------------------------
        # RESTORE PKCE CODE VERIFIER
        # ----------------------------------------------------

        flow.code_verifier = code_verifier


        # ----------------------------------------------------
        # EXCHANGE AUTHORIZATION CODE FOR TOKENS
        # ----------------------------------------------------

        flow.fetch_token(
            authorization_response=str(request.url)
        )


        credentials = flow.credentials


        # ----------------------------------------------------
        # SAVE CREDENTIALS
        # ----------------------------------------------------

        credentials_store["gmail"] = credentials


        # ----------------------------------------------------
        # CONNECT TO GMAIL
        # ----------------------------------------------------

        service = build(
            "gmail",
            "v1",
            credentials=credentials
        )


        # ----------------------------------------------------
        # GET GMAIL PROFILE
        # ----------------------------------------------------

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


        # ----------------------------------------------------
        # SAVE USER INFORMATION IN SESSION
        # ----------------------------------------------------

        request.session["user_email"] = email

        request.session["authenticated"] = True


        # ----------------------------------------------------
        # REMOVE OAUTH TEMPORARY DATA
        # ----------------------------------------------------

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
        print("========================================")
        print()


        # ----------------------------------------------------
        # IMPORTANT:
        #
        # Instead of leaving the OAuth callback in browser
        # history, use an HTML page with location.replace().
        #
        # This replaces the callback URL in browser history.
        # ----------------------------------------------------

        html = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <title>Login Successful</title>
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

        # Prevent browser caching of OAuth callback
        response.headers["Cache-Control"] = "no-store"
        response.headers["Pragma"] = "no-cache"
        response.headers["Expires"] = "0"

        return response


    except Exception as e:

        print()
        print("========================================")
        print("GOOGLE LOGIN ERROR")
        print("========================================")
        print(str(e))
        print("========================================")
        print()

        # Clean OAuth temporary session data

        request.session.pop(
            "oauth_state",
            None
        )

        request.session.pop(
            "code_verifier",
            None
        )

        # Do NOT show the callback error page.
        # Send user back to landing page.

        return RedirectResponse(
            url=FRONTEND_HOME,
            status_code=303
        )


# ============================================================
# CHECK LOGIN STATUS
# ============================================================

@router.get("/status")
def auth_status(request: Request):

    authenticated = (
        request.session.get("authenticated", False)
        and credentials_store.get("gmail") is not None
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
    # REMOVE GMAIL CREDENTIALS
    # --------------------------------------------------------

    credentials_store.pop(
        "gmail",
        None
    )


    # --------------------------------------------------------
    # CLEAR SESSION
    # --------------------------------------------------------

    request.session.clear()


    print("Gmail credentials cleared.")
    print("Session cleared.")
    print("User logged out.")
    print("========================================")
    print()


    response = RedirectResponse(
        url=FRONTEND_HOME,
        status_code=303
    )


    # --------------------------------------------------------
    # PREVENT CACHE
    # --------------------------------------------------------

    response.headers["Cache-Control"] = "no-store"
    response.headers["Pragma"] = "no-cache"
    response.headers["Expires"] = "0"


    return response