from sqlalchemy.orm import Session
from app import models, schemas


# =========================
# USER FUNCTIONS
# =========================

def create_user(db: Session, user: schemas.UserCreate):
    db_user = models.User(
        name=user.name,
        email=user.email
    )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    return db_user


def get_users(db: Session):
    return db.query(models.User).all()


# =========================
# EMAIL FUNCTIONS
# =========================

def create_or_update_email(db: Session, email_data: dict):

    # Check whether this Gmail email already exists
    existing_email = db.query(models.Email).filter(
        models.Email.gmail_id == email_data["id"]
    ).first()

    if existing_email:

        # Update existing email
        existing_email.sender = email_data["sender"]
        existing_email.subject = email_data["subject"]
        existing_email.date = email_data["date"]
        existing_email.snippet = email_data["snippet"]
        existing_email.category = email_data["category"]
        existing_email.priority = email_data["priority"]
        existing_email.score = email_data["score"]

        db.commit()
        db.refresh(existing_email)

        return existing_email

    # Create new email
    new_email = models.Email(
        gmail_id=email_data["id"],
        sender=email_data["sender"],
        subject=email_data["subject"],
        date=email_data["date"],
        snippet=email_data["snippet"],
        category=email_data["category"],
        priority=email_data["priority"],
        score=email_data["score"]
    )

    db.add(new_email)
    db.commit()
    db.refresh(new_email)

    return new_email


def get_saved_emails(db: Session):
    return db.query(models.Email).all()