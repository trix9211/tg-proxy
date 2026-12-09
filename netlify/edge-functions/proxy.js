export default async (request) => {
  const url = new URL(request.url);
  const target = `https://api.telegram.org${url.pathname}${url.search}`;
  const headers = new Headers(request.headers);
  headers.delete("host");
  headers.delete("content-length");
  const body = request.method !== "GET" && request.method !== "HEAD" ? await request.text() : undefined;
  return fetch(target, {
    method: request.method,
    headers,
    body,
  });
};
