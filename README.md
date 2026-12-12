# Landing veterinaria — Plantilla React + Vite + Tailwind

Landing para clínica veterinaria. Todo el contenido (textos, servicios, FAQ, contacto, WhatsApp, footer) se edita en `src/data/siteConfig.js`.

## Puesta en marcha
```bash
npm install
cp .env.example .env   # y completa las variables
npm run dev
```

## Variables de entorno (`.env`)
- `VITE_WEB3FORMS_ACCESS_KEY`: clave de [Web3Forms](https://web3forms.com/) para recibir los mensajes por correo.
- `VITE_GOOGLE_SHEET_URL`: URL `/exec` de Google Apps Script (respaldo opcional en Google Sheets).
- `VITE_SITE_URL`: URL pública del sitio, sin `/` final (se usa en canonical y Open Graph).

En Vercel, configura las mismas variables y haz un Redeploy.

## Imágenes
Reemplaza (mismo nombre) los archivos de `src/assets/images/`: `hero.webp` (1920×1080), `about.webp` (1200×675) y `avatar-1/2/3.webp` (cuadradas). La imagen para redes sociales es `public/og-image.jpg` (1200×630).

## Colores
Se definen en `src/index.css` (`@theme`): principal teal `#1FA39A`, azul marino `#2E4A62`, acento ámbar `#F2B84B`, fondo `#F7FBFA` y texto `#1E293B`.

## Mapa del footer
Pega en `footer.map.embedUrl` el `src` del iframe de Google Maps (Compartir → Insertar un mapa).

## Comandos
`npm run dev` · `npm run build` · `npm run preview`
