export default {
async fetch(request, env) {
const url = new URL(request.url);

if (request.method === "GET" && url.pathname === "/api/services") {
  try {
    const { results } = await env.DB.prepare(
      "SELECT * FROM services ORDER BY id"
    ).all();

    return Response.json(results);
  } catch (error) {
    return Response.json({ error: "Database not ready" }, { status: 500 });
  }
}

if (request.method === "GET" && url.pathname === "/api/health") {
  return Response.json({ status: "Pest Hunter API running" });
}

return new Response("Pest Hunter API is running");

}
};
