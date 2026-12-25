/* Werkzeuge für KI-Assistenten im Browser (WebMCP). Sie rufen dieselbe öffentliche Auskunft auf wie /mcp und lesen nur. */
(async () => {
  "use strict";
  const kontext = document.modelContext || navigator.modelContext;
  if (!kontext?.registerTool || location.hostname !== "deltatree.de") return; // andere Domains haben keine Auskunft
  const ruf = async (method, params) => {
    const a = await fetch("/mcp", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }) });
    const d = await a.json();
    if (d.error) throw new Error(d.error.message);
    return d.result;
  };
  try {
    const { tools } = await ruf("tools/list", {});
    for (const { name, title, description, inputSchema } of tools) {
      await kontext.registerTool({ name, title, description, inputSchema, annotations: { readOnlyHint: true },
        execute: (eingabe) => ruf("tools/call", { name, arguments: eingabe || {} }) });
    }
  } catch { /* ohne Werkzeuge bleibt die Seite wie immer */ }
})();
