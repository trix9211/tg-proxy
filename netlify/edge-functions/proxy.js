export default async (request) => {
  const url = new URL(request.url);
  const target = `https://telegram.org${url.pathname}${url.search}`;
  return fetch(target, {
    method: request.method,
    headers: request.headers,
    body: request.method !== "GET" && request.method !== "HEAD" ? request.body : undefined,
  });
};

export const config = { path: "/*" };
