import { api } from './src/services/api.js';

async function test() {
  const res = await fetch('https://n8n-n8n.n4k6yy.easypanel.host/webhook/smt-sesions?t=all');
  const data = await res.json();
  console.log("Data length:", data.length);
  if (data.length > 0) {
    console.log("First item keys:", Object.keys(data[0]));
    console.log("First item Fecha de Envío:", data[0]["Fecha de Envío"]);
    
    const sorted = [...data].sort((a, b) => {
      const dateA = a["Fecha de Envío"] ? new Date(a["Fecha de Envío"]).getTime() : 0;
      const dateB = b["Fecha de Envío"] ? new Date(b["Fecha de Envío"]).getTime() : 0;
      const valA = isNaN(dateA) ? 0 : dateA;
      const valB = isNaN(dateB) ? 0 : dateB;
      return valB - valA;
    });
    console.log("Top 5 sorted dates:", sorted.slice(0, 5).map(s => s["Fecha de Envío"]));
  }
}
test();
