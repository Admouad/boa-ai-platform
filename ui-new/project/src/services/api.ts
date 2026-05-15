import type { AskResponse, Conversation } from '../types';

const BACKEND_URL = "http://localhost:8081";

export async function askQuestion(question: string, sessionId: string): Promise<AskResponse> {

  const response = await fetch(`${BACKEND_URL}/api/ask`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ question, sessionId }),
  });

  if (!response.ok) {
    throw new Error('Failed to get response from bot');
  }

  return await response.json();
}

export async function getHistory(): Promise<Conversation[]> {

  const response = await fetch(`${BACKEND_URL}/api/admin/history`);

  if (!response.ok) {
    throw new Error('Failed to fetch history');
  }

  return await response.json();
}

export async function getSessionHistory(sessionId: string): Promise<Conversation[]> {

  const response = await fetch(`${BACKEND_URL}/api/admin/history?sessionId=${sessionId}`);

  if (!response.ok) {
    throw new Error('Failed to fetch session history');
  }

  return await response.json();
}

export async function clearHistory(): Promise<void> {

  const response = await fetch(`${BACKEND_URL}/api/admin/history`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    throw new Error('Failed to clear history');
  }

}

export async function getNearestBoa(lat: number, lon: number): Promise<string> {

  const response = await fetch(
      `${BACKEND_URL}/api/boa-nearest?lat=${lat}&lon=${lon}`
  );

  if (!response.ok) {
    throw new Error("Failed to find BOA agency");
  }

  return await response.text();
}