export function urlSegmentFromEnd(pos) {
  const path = window.location.pathname;
  const segments = path.split("/").filter(Boolean);

  if (pos < 1 && pos > segments.length) {
    return undefined;
  }

  return segments[segments.length - pos];
}
