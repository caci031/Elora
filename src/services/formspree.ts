import { FORMSPREE_ENDPOINT } from '../config/siteMeta';

export async function submitToFormspree(payload: Record<string, unknown>): Promise<void> {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    let message = 'No s’ha pogut enviar el formulari.';
    try {
      const data = await response.json();
      if (data?.errors?.[0]?.message) {
        message = data.errors[0].message;
      }
    } catch {
      // Fallback to generic error message
    }
    throw new Error(message);
  }
}
