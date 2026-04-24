function buildGraph(edges) {
  const adj = {};
  const parent = {};

  for (let edge of edges) {
    const [u, v] = edge.split("->");

    // 🔥 Multi-parent fix: first parent wins
    if (parent[v]) continue;
    parent[v] = u;

    if (!adj[u]) adj[u] = [];
    adj[u].push(v);

    if (!adj[v]) adj[v] = [];
  }

  return { adj, parent };
}

module.exports = { buildGraph };