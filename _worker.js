export default {
  async fetch(request, env, ctx) {
    const user = env.AUTH_USER || "admin";
    const pass = env.AUTH_PASS || "LilloDiana2023";

    const authHeader = request.headers.get("Authorization");
    const expected = "Basic " + btoa(`${user}:${pass}`);

    if (authHeader !== expected) {
      return new Response("Accesso negato", {
        status: 401,
        headers: {
          "WWW-Authenticate": 'Basic realm="Area Riservata"',
        },
      });
    }

    return new Response("OK");
  },
};
