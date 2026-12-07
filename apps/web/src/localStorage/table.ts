export const lsTableKey = 'table';

// A QR table session is valid for one hour from the scan; activity does not extend it.
export const TABLE_SESSION_MS = 60 * 60 * 1000;

export type TableSession = { id: number; name: string; scannedAt: number };

export function isTableSessionValid(session: TableSession | null, now: number) {
  return !!session && now - session.scannedAt < TABLE_SESSION_MS;
}

export function lsSaveTableSession(session: TableSession | null) {
  if (typeof window !== 'undefined') {
    if (session) window.localStorage.setItem(lsTableKey, JSON.stringify(session));
    else window.localStorage.removeItem(lsTableKey);
  }
}

export function lsGetTableSession(): TableSession | null {
  if (typeof window !== 'undefined') {
    try {
      const tableInfo = JSON.parse(window.localStorage.getItem(lsTableKey) ?? 'null');
      // Entries saved before the 1h session stored the scan time as `time`.
      const scannedAt = tableInfo?.scannedAt ?? tableInfo?.time;
      if (typeof tableInfo?.id === 'number' && typeof scannedAt === 'number') {
        return { id: tableInfo.id, name: tableInfo.name, scannedAt };
      }
    } catch {
      // A corrupt entry is treated as missing.
    }
  }

  return null;
}
