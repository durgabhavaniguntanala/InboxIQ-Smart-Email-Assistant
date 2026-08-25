const API_URL = " https://inboxiq-backend-6ybk.onrender.com";

export interface BackendEmail {
  id: string;
  sender: string;
  subject: string;
  date: string;
  snippet: string;
  category: string;
  priority: string;
  score: number;
}

export async function getEmails(): Promise<BackendEmail[]> {
  const response = await fetch(`${API_URL}/emails`, {
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch emails");
  }

  const data = await response.json();

  if (data.error) {
    throw new Error(data.error);
  }

  return data.emails;
}