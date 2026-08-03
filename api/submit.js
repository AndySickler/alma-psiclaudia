// api/submit.js — Reenvía el resumen al webhook (opcional, -> Google Sheets vía Apps Script o Make.com)
// Variable de entorno opcional: WEBHOOK_URL

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const webhookUrl = process.env.WEBHOOK_URL;
  if (!webhookUrl) {
    return res.status(200).json({ ok: true, note: "WEBHOOK_URL no configurado" });
  }

  try {
    const data = req.body;
    const payload = {
      timestamp: new Date().toISOString(),
      nombre: data.n || "",
      edad: data.edad || "",
      pais: data.pais || "",
      ciudad: data.ciudad || "",
      motivo: data.m || "",
      tiempo: data.t || "",
      area: data.a || "",
      terapia_previa: data.h || "",
      expectativas: data.e || "",
      modalidad: data.mod || ""
    };

    await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    return res.status(200).json({ ok: true });
  } catch (e) {
    return res.status(200).json({ ok: false, error: String(e) });
  }
}
