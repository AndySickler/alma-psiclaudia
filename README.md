# Alma — Intake conversacional de Claudia Reyes

Alma recibe a interesados en terapia con una conversación cálida (no formulario), recopila info de evaluación inicial, y cierra con el WhatsApp de Claudia + resumen copiable.

## Estructura
```
alma-app/
├── index.html         frontend del chat (2 botones: copiar + WhatsApp)
├── alma-avatar.jpg    foto de Alma
├── api/
│   ├── chat.js        proxy a Anthropic + system prompt del intake
│   └── submit.js      webhook opcional (registro en Sheets, desactivado sin WEBHOOK_URL)
└── vercel.json
```

## Flujo de la conversación
Nombre -> País (si Colombia -> ciudad) -> Motivo -> Tiempo -> Área -> Terapia previa -> Expectativas -> Modalidad -> Info del servicio (precio por país + horarios en hora Colombia) -> Cierre con resumen + botón WhatsApp.

## Datos del resumen
Nombre, País, Ciudad, Motivo, Tiempo, Área, Terapia previa, Expectativas, Modalidad.

## Deploy
Sube el CONTENIDO de esta carpeta a la RAÍZ del repo. Vercel redeploya solo.
Variable obligatoria: ANTHROPIC_API_KEY. Requiere créditos en console.anthropic.com.
El registro en Sheets es opcional y está desactivado (sin WEBHOOK_URL).

## Cambiar el guion
Todo el comportamiento vive en api/chat.js, constante SYSTEM.
