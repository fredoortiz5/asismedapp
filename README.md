# ResidenteApp — Versión Groq (Llama 3.3)

## Estructura del proyecto

```
residente-app-groq/
├── api/
│   └── chat.js          ← Backend seguro (proxy hacia Groq)
├── public/
│   └── index.html       ← La aplicación completa
├── vercel.json          ← Configuración de Vercel
└── README.md
```

---

## Paso 1 — Obtener tu API Key de Groq

1. Ve a https://console.groq.com
2. Crea una cuenta (puedes entrar con Google o GitHub)
3. Ve a **API Keys** → **Create API Key**
4. Copia la clave (empieza con `gsk_...`)

El tier gratuito de Groq incluye:
- 14,400 solicitudes/día con Llama 3.3 70B
- Sin tarjeta de crédito requerida

---

## Paso 2 — Subir el proyecto a GitHub

1. Ve a https://github.com y crea una cuenta si no tienes
2. Crea un repositorio nuevo llamado `residente-app`
   - Visibilidad: Public o Private (ambos funcionan)
3. Sube toda la carpeta `residente-app-groq/` al repositorio

---

## Paso 3 — Desplegar en Vercel

1. Ve a https://vercel.com y crea cuenta con GitHub
2. Haz clic en **Add New Project**
3. Selecciona el repositorio `residente-app`
4. Configuración:
   - Framework Preset: **Other**
   - Root Directory: `./`
5. Haz clic en **Deploy**

---

## Paso 4 — Agregar la API Key (CRÍTICO)

Después del primer deploy:

1. En Vercel → tu proyecto → **Settings** → **Environment Variables**
2. Agrega:
   - **Name**: `GROQ_API_KEY`
   - **Value**: tu clave `gsk_...`
   - **Environment**: Production + Preview + Development
3. Haz clic en **Save**
4. Ve a **Deployments** → último deploy → **Redeploy**

---

## Paso 5 — Tu app está en línea

URL automática tipo:
```
https://residente-app-tuusuario.vercel.app
```

---

## Modelo usado

**llama-3.3-70b-versatile** — el modelo más capaz de Groq, excelente en español
y razonamiento clínico. Velocidad de respuesta: ~1-2 segundos.

---

## Costos

| Servicio        | Costo                          |
|-----------------|--------------------------------|
| Vercel hosting  | Gratis                         |
| Groq API        | Gratis (14,400 req/día)        |

Esta versión es completamente gratuita para uso personal o académico.
