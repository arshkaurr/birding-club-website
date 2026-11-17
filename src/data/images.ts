const DRIVE_HOSTS = new Set(['drive.google.com', 'docs.google.com']);
const DRIVE_ID = /^[A-Za-z0-9_-]{10,}$/;

/**
 * Turn a Google Drive share link into a URL that works in an <img> tag.
 *
 *   https://drive.google.com/file/d/{id}/view?usp=sharing -> https://drive.google.com/thumbnail?id={id}&sz=w1000
 *   https://drive.google.com/open?id={id}                 -> same
 *
 * Any other URL is returned unchanged. The Drive file must be shared as
 * "Anyone with the link can view" or the image won't load.
 */
export function toImageUrl(url: string): string {
  const trimmed = url.trim();
  const id = extractDriveFileId(trimmed);
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w1000` : trimmed;
}

export function extractDriveFileId(url: string): string | null {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (!DRIVE_HOSTS.has(parsed.hostname)) return null;

  const pathMatch = parsed.pathname.match(/\/file\/(?:u\/\d+\/)?d\/([^/]+)/);
  const id = pathMatch?.[1] ?? parsed.searchParams.get('id');
  return id && DRIVE_ID.test(id) ? id : null;
}
