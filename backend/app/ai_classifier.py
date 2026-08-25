def classify_email(subject, sender, snippet):
    """
    Classify an email based on its subject, sender and snippet.
    """

    text = f"{subject} {sender} {snippet}".lower()

    # Internship
    internship_keywords = [
        "intern",
        "internship",
        "interns",
        "trainee",
        "student internship"
    ]

    if any(keyword in text for keyword in internship_keywords):
        return {
            "category": "Internship",
            "priority": "High",
            "score": 90
        }

    # Jobs
    job_keywords = [
        "job",
        "hiring",
        "vacancy",
        "career",
        "employment",
        "job opportunity",
        "job alert"
    ]

    if any(keyword in text for keyword in job_keywords):
        return {
            "category": "Job",
            "priority": "High",
            "score": 85
        }

    # Education
    education_keywords = [
        "course",
        "learning",
        "certification",
        "certificate",
        "training",
        "workshop",
        "webinar",
        "class"
    ]

    if any(keyword in text for keyword in education_keywords):
        return {
            "category": "Education",
            "priority": "Medium",
            "score": 65
        }

    # Networking
    networking_keywords = [
        "connect",
        "connection",
        "invitation",
        "linkedin",
        "network"
    ]

    if any(keyword in text for keyword in networking_keywords):
        return {
            "category": "Networking",
            "priority": "Medium",
            "score": 60
        }

    # Promotions
    promotion_keywords = [
        "offer",
        "discount",
        "sale",
        "deal",
        "special offer",
        "limited time"
    ]

    if any(keyword in text for keyword in promotion_keywords):
        return {
            "category": "Promotion",
            "priority": "Low",
            "score": 30
        }

    # Notifications
    notification_keywords = [
        "notification",
        "alert",
        "update",
        "reminder",
        "verification"
    ]

    if any(keyword in text for keyword in notification_keywords):
        return {
            "category": "Notification",
            "priority": "Low",
            "score": 35
        }

    # Personal
    personal_keywords = [
        "family",
        "friend",
        "hello",
        "birthday"
    ]

    if any(keyword in text for keyword in personal_keywords):
        return {
            "category": "Personal",
            "priority": "Medium",
            "score": 50
        }

    # Default
    return {
        "category": "Other",
        "priority": "Low",
        "score": 20
    }