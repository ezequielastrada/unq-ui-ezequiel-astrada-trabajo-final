// services/wordApi.js
export async function wordExists(word) {
  const res = await fetch(`/api/validate?word=${encodeURIComponent(word)}`);
  if (!res.ok) throw new Error("Error al consultar la API");
  const data = await res.json();
  return data.exists;
}