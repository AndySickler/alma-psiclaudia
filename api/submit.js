// api/submit.js — Reenvía el resumen al webhook de Make.com (-> Google Sheets)
// Variable de entorno requerida: WEBHOOK_URL (URL del webhook de Make.com)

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
      ciudad: data.ciudad || "",
      pais: data.pais || "",
      estilo_apego: data.estilo || "",
      urgencia: data.urgencia || "",
      modalidad: data.mod || "",
      puntos_clave: data.puntos || ""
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
