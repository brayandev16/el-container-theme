# El Container — Tema Shopify

Tema personalizado para **El Container**, una marca de equipamiento y ropa de alto rendimiento con una identidad visual editorial y oscura. Está construido sobre Shopify Online Store 2.0 con Liquid, CSS y JavaScript vanilla, sin frameworks ni paso de compilación.

## Funcionalidades

- **Inicio editable** con hero, productos destacados y manifiesto de marca.
- **Catálogo** con barra lateral de filtros, grilla de productos y paginación.
- **Producto** con galería, selector de variantes, precios, botón de añadir al carrito y productos relacionados.
- **Carrito** con actualización AJAX de cantidades, eliminación de productos y resumen.
- **Landing de producto** (`product.landing.json`) para campañas con hero, características, selector de variante, FAQ y productos relacionados.
- **Página de contacto** y plantilla genérica de páginas.
- **Header sticky**, navegación responsive, menú móvil y notificaciones de carrito.
- **Personalización desde el editor**: colores, tipografías, favicon, redes sociales y tipo de carrito.
- **Localización en español** (`locales/es.default.json`).

## Stack

| Capa | Tecnología |
| --- | --- |
| Plantillas | Shopify Liquid / Online Store 2.0 |
| Estilos | CSS moderno con custom properties |
| Interacción | JavaScript vanilla (ES6) |
| Tipografías | Shopify Font Picker + Material Symbols |
| Herramientas | Shopify CLI 3.x |

No requiere Node.js para el tema en sí; Shopify CLI lo necesita para ejecutarse.

## Requisitos

- Una tienda Shopify con permisos para administrar temas.
- [Shopify CLI](https://shopify.dev/docs/themes/tools/cli) 3.x.
- Node.js 18 o superior (requisito de Shopify CLI).

## Desarrollo local

```bash
npm install -g @shopify/cli@latest
shopify theme dev --store tu-tienda.myshopify.com
```

La vista previa estará disponible en `http://127.0.0.1:9292`.

Para validar el tema con Theme Check:

```bash
shopify theme check
```

## Estructura

```text
.
├── assets/                 # CSS, JS e imágenes del tema
├── config/                 # Esquema y valores de configuración
├── layout/theme.liquid     # Layout principal
├── locales/                # Traducciones (español)
├── sections/               # Secciones editables
├── snippets/               # Componentes reutilizables
├── templates/              # Plantillas JSON
└── stitch_el_container_e_commerce_store/
                            # Referencias visuales de diseño (HTML/PNG)
```

Los archivos de `stitch_el_container_e_commerce_store/` son referencias de diseño y no forman parte del tema que Shopify carga.

## Personalización

- **Colores y tipografías**: editor de temas de Shopify o `config/settings_schema.json`.
- **Redes sociales y favicon**: configuración global del tema.
- **Secciones**: cada archivo en `sections/` incluye su propio `schema` con los campos editables.
- **Traducciones**: `locales/es.default.json` y `locales/es.default.schema.json`.
- **Landing de producto**: crea una plantilla basada en `product.landing.json` desde el editor.

## Despliegue

### Desde Shopify CLI

Sube una copia como tema no publicado:

```bash
shopify theme push --store tu-tienda.myshopify.com --unpublished
```

Luego publícalo desde **Tienda online → Temas** en el administrador.

Si necesitas actualizar un tema existente sin sobrescribir la configuración del comerciante:

```bash
shopify theme push --store tu-tienda.myshopify.com --theme <theme-id> --ignore "config/settings_data.json" --ignore "templates/*.json"
```

### Desde GitHub

1. En Shopify: **Tienda online → Temas → Agregar tema → Conectar desde GitHub**.
2. Selecciona este repositorio y la rama `main`.
3. Shopify creará un tema de vista previa; publícalo cuando esté validado.

> `config/settings_data.json` y `templates/*.json` contienen contenido y configuración de la tienda. Trátalos como datos del comerciante y evita sobrescribirlos en producción.

## Seguridad

- No se incluyen credenciales, tokens ni el dominio de la tienda.
- `.gitignore` excluye `.agents/`, `.shopify/`, `.env`, `config.yml` y reportes locales de Theme Check.
- No agregues `config.yml` ni archivos de autenticación de Shopify CLI al repositorio.

## Referencias

- [Documentación de temas Shopify](https://shopify.dev/docs/themes)
- [Shopify CLI](https://shopify.dev/docs/themes/tools/cli)
- [Theme Check](https://shopify.dev/docs/themes/tools/theme-check)
