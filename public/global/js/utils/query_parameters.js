export default function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}
