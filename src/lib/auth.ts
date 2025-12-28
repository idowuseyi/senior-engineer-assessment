/**
 * Basic authentication utilities for the reviewer dashboard
 */

export function validateCredentials(username: string, password: string): boolean {
  const validUsername = process.env.REVIEWER_USERNAME || 'admin';
  const validPassword = process.env.REVIEWER_PASSWORD || 'admin123';

  return username === validUsername && password === validPassword;
}

export function parseBasicAuth(authHeader: string | null): { username: string; password: string } | null {
  if (!authHeader || !authHeader.startsWith('Basic ')) {
    return null;
  }

  try {
    const base64Credentials = authHeader.slice(6);
    const credentials = atob(base64Credentials);
    const [username, password] = credentials.split(':');

    if (!username || !password) {
      return null;
    }

    return { username, password };
  } catch {
    return null;
  }
}

export function getUnauthorizedResponse(): Response {
  return new Response('Unauthorized', {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Reviewer Dashboard"',
      'Content-Type': 'text/plain',
    },
  });
}
