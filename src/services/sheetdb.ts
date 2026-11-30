import { ShipmentRecord } from '../types';

export const SHEETDB_API_URL = 'https://sheetdb.io/api/v1/mbmk5lincmjhe';

export async function fetchAllShipments(): Promise<ShipmentRecord[]> {
  const response = await fetch(SHEETDB_API_URL, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`SheetDB error: ${response.status}`);
  }

  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

export async function searchShipmentByCodeOrClient(query: string): Promise<ShipmentRecord[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  // Use SheetDB search endpoint for tracking_code (case-insensitive)
  const searchUrl = `${SHEETDB_API_URL}/search?tracking_code=${encodeURIComponent(trimmed)}&casesensitive=false`;
  const response = await fetch(searchUrl, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
    },
  });

  if (response.ok) {
    const matches = await response.json();
    if (Array.isArray(matches) && matches.length > 0) {
      return matches;
    }
  }

  // Fallback to searching across all records (supports matching by client ID/name or partial tracking code)
  const all = await fetchAllShipments();
  const qLower = trimmed.toLowerCase();
  return all.filter(
    (row) =>
      row.tracking_code?.toLowerCase() === qLower ||
      row.client?.toLowerCase() === qLower ||
      row.tracking_code?.toLowerCase().includes(qLower) ||
      row.client?.toLowerCase().includes(qLower)
  );
}

export async function createShipment(record: ShipmentRecord): Promise<boolean> {
  try {
    const response = await fetch(SHEETDB_API_URL, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        data: [record],
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}
