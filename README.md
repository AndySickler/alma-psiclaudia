# Alma — Asistente de intake de Claudia Reyes

## Estructura
```
alma-app/
├── index.html         frontend del chat
├── alma-avatar.jpg    foto de Alma (avatar)
├── api/
│   ├── chat.js        proxy a Anthropic API
│   └── submit.js      reenvía resumen a Make.com -> Google Sheets
└── vercel.json
```

## Deploy en Vercel (paso a paso)

1. Crea un repositorio en GitHub y sube TODO el contenido de esta carpeta.
2. En console.anthropic.com obtén tu ANTHROPIC_API_KEY (compra créditos si hace falta).
3. En vercel.com → New Project → importa el repo de GitHub.
4. Antes de hacer Deploy, agrega las variables de entorno:
   - `ANTHROPIC_API_KEY` = tu llave de Anthropic
   - `WEBHOOK_URL` = la URL del webhook de Make.com (puedes agregarla después)
5. Deploy. Tendrás una URL tipo `alma-claudia.vercel.app`.

## Make.com → Google Sheets
1. En Make.com crea un escenario: módulo **Webhooks → Custom webhook**.
2. Copia la URL del webhook y ponla como `WEBHOOK_URL` en Vercel (Settings → Environment Variables) y redeploy.
3. Conecta el webhook a un módulo **Google Sheets → Add a Row**.
4. Columnas sugeridas (en este orden):
   Timestamp | Nombre | Motivo | Tiempo | Detonante | Área | Terapia previa | Expectativas | Modalidad | Disponibilidad | WhatsApp

## Cambiar el script de Alma
El comportamiento conversacional vive en `api/chat.js`, en la constante `SYSTEM`.
Edita ahí → commit a GitHub → Vercel redeploya solo.

## Cambiar lo visual
Colores, avatar, bienvenida y disclaimer están en `index.html`.

## Cambiar el avatar
Reemplaza `alma-avatar.jpg` (cuadrado, idealmente 460x460). Mantén el mismo nombre o actualiza el `src` en index.html.
