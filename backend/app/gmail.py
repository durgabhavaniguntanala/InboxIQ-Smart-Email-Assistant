import base64
import re

from googleapiclient.discovery import build


# ============================================================
# GMAIL SERVICE
# ============================================================

def get_gmail_service(credentials):
    """
    Create and return a Gmail API service using
    the authenticated user's credentials.
    """

    return build(
        "gmail",
        "v1",
        credentials=credentials
    )


# ============================================================
# EMAIL CLASSIFICATION
# ============================================================

def classify_email(subject, sender, snippet):
    """
    Simple rule-based classification for InboxIQ.

    Categories:
    - Jobs
    - Internships
    - Education
    - Networking
    - Other
    """

    text = f"{subject} {sender} {snippet}".lower()

    # Internship keywords
    internship_keywords = [
        "intern",
        "internship",
        "internships",
        "trainee",
        "student internship",
        "summer intern",
        "winter intern",
        "graduate intern",
        "stipend"
    ]

    # Job keywords
    job_keywords = [
        "job",
        "jobs",
        "hiring",
        "vacancy",
        "vacancies",
        "career",
        "careers",
        "recruitment",
        "recruiting",
        "developer",
        "engineer",
        "software engineer",
        "full time",
        "full-time",
        "part time",
        "part-time",
        "employment",
        "position",
        "opening",
        "opportunity"
    ]

    # Education keywords
    education_keywords = [
        "course",
        "courses",
        "workshop",
        "webinar",
        "seminar",
        "certification",
        "certificate",
        "training",
        "bootcamp",
        "learning"
    ]

    # Networking keywords
    networking_keywords = [
        "linkedin",
        "profile views",
        "connection request",
        "people you may know",
        "network"
    ]

    # Internship gets priority over general job keywords
    if any(keyword in text for keyword in internship_keywords):
        return "Internships"

    if any(keyword in text for keyword in job_keywords):
        return "Jobs"

    if any(keyword in text for keyword in education_keywords):
        return "Education"

    if any(keyword in text for keyword in networking_keywords):
        return "Networking"

    return "Other"


# ============================================================
# PRIORITY CLASSIFICATION
# ============================================================

def calculate_priority(category, subject, snippet):
    """
    Determine email priority.

    High:
    - Internship/job opportunities
    - Hiring/recruitment
    - Application deadlines
    - Important opportunities

    Medium:
    - General opportunities
    - Workshops/courses

    Low:
    - Networking
    - Other emails
    """

    text = f"{subject} {snippet}".lower()

    high_priority_keywords = [
        "apply now",
        "application",
        "deadline",
        "last date",
        "closing soon",
        "urgent",
        "hiring",
        "internship",
        "intern",
        "job opening",
        "job opportunity",
        "offer",
        "stipend",
        "selected",
        "shortlisted",
        "interview"
    ]

    medium_priority_keywords = [
        "workshop",
        "webinar",
        "course",
        "training",
        "certification",
        "career",
        "opportunity"
    ]

    if category in ["Jobs", "Internships"]:
        if any(keyword in text for keyword in high_priority_keywords):
            return "High"

        return "Medium"

    if any(keyword in text for keyword in high_priority_keywords):
        return "High"

    if any(keyword in text for keyword in medium_priority_keywords):
        return "Medium"

    return "Low"


# ============================================================
# EXTRACT EMAIL ADDRESS
# ============================================================

def extract_email_address(sender):
    """
    Extract only the email address from:

    Indeed <donotreply@indeed.com>

    Returns:

    donotreply@indeed.com
    """

    match = re.search(
        r"<([^>]+)>",
        sender
    )

    if match:
        return match.group(1)

    return sender


# ============================================================
# EXTRACT SENDER NAME
# ============================================================

def extract_sender_name(sender):
    """
    Extract sender display name.

    Example:

    Indeed <donotreply@indeed.com>

    becomes:

    Indeed
    """

    match = re.match(
        r"^(.*?)\s*<",
        sender
    )

    if match:
        return match.group(1).strip()

    return sender.strip()


# ============================================================
# GMAIL MESSAGE URL
# ============================================================

def create_gmail_url(message_id):
    """
    Create a direct Gmail URL for the exact email.
    """

    return (
        f"https://mail.google.com/mail/u/0/#inbox/{message_id}"
    )


# ============================================================
# GET EMAILS
# ============================================================

def get_emails(credentials, max_results=10):
    """
    Fetch the latest emails from Gmail.

    Each email contains:

    id
    sender
    senderName
    senderEmail
    subject
    date
    snippet
    category
    priority
    gmailUrl
    """

    service = get_gmail_service(credentials)

    results = service.users().messages().list(
        userId="me",
        maxResults=max_results
    ).execute()

    messages = results.get("messages", [])

    emails = []

    for message in messages:

        message_id = message["id"]

        email_data = service.users().messages().get(
            userId="me",
            id=message_id,
            format="metadata",
            metadataHeaders=[
                "From",
                "Subject",
                "Date"
            ]
        ).execute()

        headers = (
            email_data
            .get("payload", {})
            .get("headers", [])
        )

        sender = ""
        subject = ""
        date = ""

        for header in headers:

            header_name = header["name"].lower()

            if header_name == "from":
                sender = header["value"]

            elif header_name == "subject":
                subject = header["value"]

            elif header_name == "date":
                date = header["value"]

        snippet = email_data.get(
            "snippet",
            ""
        )

        # ----------------------------------------------------
        # CLASSIFICATION
        # ----------------------------------------------------

        category = classify_email(
            subject,
            sender,
            snippet
        )

        priority = calculate_priority(
            category,
            subject,
            snippet
        )

        # ----------------------------------------------------
        # SENDER INFORMATION
        # ----------------------------------------------------

        sender_name = extract_sender_name(
            sender
        )

        sender_email = extract_email_address(
            sender
        )

        # ----------------------------------------------------
        # GMAIL URL
        # ----------------------------------------------------

        gmail_url = create_gmail_url(
            message_id
        )

        # ----------------------------------------------------
        # ADD EMAIL
        # ----------------------------------------------------

        emails.append({

            "id": message_id,

            "sender": sender,

            "senderName": sender_name,

            "senderEmail": sender_email,

            "subject": subject,

            "date": date,

            "snippet": snippet,

            "category": category,

            "priority": priority,

            "gmailUrl": gmail_url
        })

    return emails


# ============================================================
# GET ONE EMAIL
# ============================================================

def get_email_by_id(credentials, email_id):
    """
    Fetch the complete content of one Gmail email.
    """

    service = get_gmail_service(
        credentials
    )

    email_data = service.users().messages().get(
        userId="me",
        id=email_id,
        format="full"
    ).execute()

    payload = email_data.get(
        "payload",
        {}
    )

    headers = payload.get(
        "headers",
        []
    )

    sender = ""
    subject = ""
    date = ""

    for header in headers:

        header_name = header["name"].lower()

        if header_name == "from":
            sender = header["value"]

        elif header_name == "subject":
            subject = header["value"]

        elif header_name == "date":
            date = header["value"]

    body = extract_email_body(
        payload
    )

    category = classify_email(
        subject,
        sender,
        body
    )

    priority = calculate_priority(
        category,
        subject,
        body
    )

    return {

        "id": email_data["id"],

        "sender": sender,

        "senderName": extract_sender_name(
            sender
        ),

        "senderEmail": extract_email_address(
            sender
        ),

        "subject": subject,

        "date": date,

        "body": body,

        "category": category,

        "priority": priority,

        "gmailUrl": create_gmail_url(
            email_data["id"]
        )
    }


# ============================================================
# EXTRACT EMAIL BODY
# ============================================================

def extract_email_body(payload):
    """
    Extract the plain-text body from a Gmail message.
    """

    # --------------------------------------------------------
    # Case 1: Direct body
    # --------------------------------------------------------

    body_data = (
        payload
        .get("body", {})
        .get("data")
    )

    if body_data:

        try:

            return base64.urlsafe_b64decode(
                body_data.encode("UTF-8")
            ).decode(
                "UTF-8",
                errors="ignore"
            )

        except Exception:

            return ""

    # --------------------------------------------------------
    # Case 2: Multipart email
    # --------------------------------------------------------

    for part in payload.get(
        "parts",
        []
    ):

        # Plain text
        if part.get(
            "mimeType"
        ) == "text/plain":

            data = (
                part
                .get("body", {})
                .get("data")
            )

            if data:

                try:

                    return base64.urlsafe_b64decode(
                        data.encode("UTF-8")
                    ).decode(
                        "UTF-8",
                        errors="ignore"
                    )

                except Exception:

                    continue

        # Nested multipart
        if part.get("parts"):

            body = extract_email_body(
                part
            )

            if body:

                return body

    return ""