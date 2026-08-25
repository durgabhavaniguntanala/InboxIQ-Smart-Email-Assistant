from sqlalchemy import Column, Integer, String, Text
from app.database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)


class Email(Base):
    __tablename__ = "emails"

    id = Column(Integer, primary_key=True, index=True)

    # Gmail information
    gmail_id = Column(String, unique=True, index=True)
    sender = Column(String)
    subject = Column(String)
    date = Column(String)
    snippet = Column(Text)

    # AI classification
    category = Column(String)
    priority = Column(String)
    score = Column(Integer)