# Blvck Sheep v2.0 — Auditoría y mejoras

Branch: `v2.0-redesign` · Fecha: 2026-12-14

## Resumen

| Métrica (home, escritorio) | v1 (producción) | v2 (este branch) |
|---|---|---|
| Peso total de la página | ~2,984 KB | ~765 KB (**−74 %**) |
| Imágenes originales sin optimizar | 6 (hasta 714 KB c/u) | 0 |
| `<img>` sin optimizar en el sitio | 15 | 0 |
| Páginas de detalle pre-renderizadas (SSG) | 0 | 38 |
| Navegación visible entre 768–1199 px | ❌ No había menú | ✅ |


---

## 1. Problemas encontrados y corregidos

### Rendimiento
- **Imágenes crudas (`<img src={x.src}>`)**: 15 lugares cargaban el archivo original
  (PNG/WebP de hasta 7008 px) sin redimensionar. El home bajaba ~2.5 MB solo de
  imágenes de "Accommodations" y el "Travelogue". → Migrados todos a `next/image`
  con `fill` + `sizes` correctos, y formatos AVIF/WebP en `next.config.ts`.
- **Rutas dinámicas renderizadas en cada visita**: destinos, blog, hoteles, hostales
  e itinerarios eran `ƒ (Dynamic)`. → `generateStaticParams` en las 5 rutas: ahora
  son HTML estático (más rápido y mejor para Google).
- **Texto principal oculto tras una animación**: el título del hero empezaba con
  `opacity: 0` hasta que cargaba el JavaScript, lo que retrasa el LCP. → Eliminado.

### Bugs de UX
- **Sin menú en tablets / laptops pequeñas**: los links se ocultaban debajo de
  1200 px y la hamburguesa desaparecía desde 768 px. Entre ambos no había forma de
  navegar. → La hamburguesa ahora aparece hasta 1199 px.
- **Tarjetas de servicios vacías en celular**: la descripción de *Shared / Private /
  Standard* solo aparecía con hover, que no existe en pantallas táctiles. → Nueva
  variante `can-hover:` en Tailwind: en táctil la descripción se muestra siempre;
  con mouse se mantiene el efecto original.
- **HTML inválido**: `<Link>` dentro de `<button>` (y viceversa) en el navbar. → Corregido.
- **Menú solo en inglés**: los links del navbar no se traducían. → Ahora EN/ES.
- **`<html lang>` siempre en "en"** aunque el visitante cambie a español. → Se
  sincroniza con el idioma activo (lectores de pantalla y Google).

### Accesibilidad
- Link "Saltar al contenido" para teclado.
- Respeto de "reducir movimiento" del sistema operativo en todas las animaciones
  (`MotionConfig reducedMotion="user"`).
- `aria-current` en el link de la página activa, Escape cierra el menú móvil.

### SEO / Seguridad
- `/admin/quoter` (cotizador interno con precios) era indexable. → `noindex` +
  `Disallow` en robots.txt para `/admin/`, `/api/` y `/success`.
- Headers de seguridad básicos (`nosniff`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`).
- La API key de Google Places usaba prefijo `NEXT_PUBLIC_` (Next.js puede meter esas
  variables en el JavaScript público). → El código ahora lee primero
  `GOOGLE_API_KEY` / `GOOGLE_PLACE_ID` y usa la variable vieja como respaldo.

---

## 2. Nuevas funcionalidades (conversión)

### Hero (se mantiene el estilo all-black original)
- Mismo diseño minimalista sobre negro, sin imágenes de fondo.
- Toques modernos: título más grande y con tracking más cerrado, punto animado en
  el badge, flecha en el CTA, link secundario "Cotiza al instante" que baja al
  cotizador, y una franja discreta con las rutas diarias.

### Cotizador instantáneo (`src/sections/QuickQuote.tsx`)
- Sección propia, justo debajo de "Servicios" en el home, y también en `/services`.
- Origen → destino (solo combinaciones que existen en `data/pricing.ts`), fecha,
  viajeros, compartido/privado.
- Muestra **precio "desde" y horarios en vivo** desde la misma tabla de precios:
  actualizar `data/pricing.ts` actualiza el cotizador, la tabla y el admin.
- El botón abre WhatsApp con el mensaje ya armado (ruta, fecha, pax, tipo).

### Botón flotante de WhatsApp
- Aparece al hacer scroll en todas las páginas (excepto `/admin`), bilingüe.

### Medición
- Cada clic a WhatsApp envía un evento `whatsapp_click` a GA4 / Google Ads con su
  ubicación (`hero_cta`, `quick_quote`, `quick_quote_custom_route`, `floating_button`).
  Se puede marcar como conversión en GA4.

### Orden del home
Hero → Introducing Blvck Sheep → Servicios → **Cotizador** → Features →
Popular Ideas → Alojamientos → Destinos → Reseñas → Blog → FAQ → CTA.
Primero se entiende cómo funcionamos y después se cotiza.

---

## 3. Acciones que te tocan a ti

1. **Vercel → Environment Variables**: crea `GOOGLE_API_KEY` y `GOOGLE_PLACE_ID`
   (mismos valores) y luego borra las versiones `NEXT_PUBLIC_`. Rota la key si
   alguna vez estuvo expuesta, y restríngela a la Places API.
2. **GA4**: marca el evento `whatsapp_click` como conversión.
3. Revisa el **preview de Vercel** de este branch antes de hacer merge.

## 4. Siguientes pasos recomendados (no incluidos aquí)

- **i18n con URLs reales** (`/es/...`): hoy el español solo existe en el navegador
  (localStorage), así que Google solo indexa la versión en inglés. Es el cambio de
  SEO con más impacto pendiente, pero toca todas las páginas.
- Quitar los selectores de idioma duplicados dentro de las páginas interiores
  (ahora el selector global vive en el navbar).
- `/admin/quoter` sigue accesible para quien conozca la URL: agregar protección
  (Basic Auth vía middleware o Vercel Password Protection).
- Comprimir las fotos fuente (`src/assets/images` pesa 18 MB; varias de 4000–7000 px).
- Actualizar `eslint-config-next` (15.x) para que coincida con Next 16.
