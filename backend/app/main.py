from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from starlette.middleware.sessions import SessionMiddleware

from app import auth
from app import gmail


app = FastAPI(
    title="InboxIQ Backend",
    version="1.0.0"
)


# ============================================================
# SESSION MIDDLEWARE
# ============================================================

app.add_middleware(
    SessionMiddleware,

    # IMPORTANT:
    # Use a strong secret in production.
    secret_key="inboxiq-secret-key-change-later",

    session_cookie="inboxiq_session",

    max_age=3600,

    # Required when frontend and backend are on different sites
    same_site="none",

    # Render uses HTTPS
    https_only=True
)


# ============================================================
# CORS
# ============================================================

app.add_middleware(
    CORSMiddleware,

    # Local frontend during development
    allow_origins=[
        "http://localhost:5173",
        "https://inbox-iq-smart-email-assistant-ten.vercel.app",
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


# ============================================================
# AUTHENTICATION
# ============================================================

app.include_router(

    auth.router,
    prefix="/auth",
    tags=["Authentication"]
)


# ============================================================
# GET GMAIL EMAILS
# ============================================================

@app.get("/emails", tags=["Gmail"])
def get_emails(request: Request):

    # --------------------------------------------------------
    # CHECK SESSION
    # --------------------------------------------------------

    if not request.session.get("authenticated"):
        return {
            "error": "NOT_AUTHENTICATED"
        }


    credentials = auth.credentials_store.get("gmail")


    if not credentials:
        return {
            "error": "NOT_AUTHENTICATED"
        }


    try:

        emails = gmail.get_emails(
            credentials,
            max_results=10
        )

        return {
            "count": len(emails),
            "emails": emails
        }


    except Exception as e:

        print("========================================")
        print("GMAIL FETCH ERROR")
        print(str(e))
        print("========================================")

        return {
            "error": "Unable to fetch your Gmail emails.",
            "details": str(e)
        }


# ============================================================
# GET ONE EMAIL
# ============================================================

@app.get("/emails/{email_id}", tags=["Gmail"])
def get_single_email(
    email_id: str,
    request: Request
):

    # --------------------------------------------------------
    # CHECK SESSION
    # --------------------------------------------------------

    if not request.session.get("authenticated"):
        return {
            "error": "NOT_AUTHENTICATED"
        }


    credentials = auth.credentials_store.get("gmail")


    if not credentials:
        return {
            "error": "NOT_AUTHENTICATED"
        }


    try:

        email = gmail.get_email_by_id(
            credentials,
            email_id
        )

        return email


    except Exception as e:

        print("========================================")
        print("SINGLE EMAIL ERROR")
        print(str(e))
        print("========================================")

        return {
            "error": "Unable to fetch this Gmail email.",
            "details": str(e)
        }


# ============================================================
# ROOT
# ============================================================

@app.get("/")
def root():

    return {
        "message": "InboxIQ Backend is running"
    }


# ============================================================
# HEALTH
# ============================================================

@app.get("/health")
def health():

    return {
        "status": "healthy"
    }