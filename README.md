# SheetSnap

Sitio web oficial de **SheetSnap**, la app Android para escanear recibos, registrar millas/kilómetros y estimar tu ganancia neta. Está pensada para trabajadores independientes y conductores de plataformas (rideshare y entregas).

El sitio es estático (HTML, CSS y JavaScript puro, sin dependencias ni proceso de compilación) y está alojado en GitHub Pages.

## Páginas

| Archivo | Descripción |
|---|---|
| `index.html` | Página principal: presentación y características de la app |
| `privacidad.html` | Política de privacidad (incluye el uso de datos de Google y el alcance `drive.file`) |
| `terminos.html` | Términos de servicio (suscripción, pagos y cancelación vía Google Play) |

## Características de la app

- **Escáner de recibos sin conexión:** lee comercio, total y fecha con reconocimiento de texto en el dispositivo.
- **Registro de millas/kilómetros:** estima la deducción vehicular con la tarifa estándar del IRS (EE. UU.) o las tarifas de la CRA (Canadá).
- **Sincronización con Google Sheets:** envía turnos y gastos a una hoja en tu propio Google Drive; la app solo accede a los archivos que ella crea.
- **Ganancia neta estimada por hora:** después de gastos y depreciación estimada del vehículo.
- Prueba gratuita de 17 días; después requiere suscripción mediante Google Play.

## Estructura del proyecto

```
sheetsnap/
├── index.html
├── privacidad.html
├── terminos.html
├── css/
│   └── estilos.css          # Estilos del sitio
├── js/
│   ├── idiomas.js           # Traducciones del sitio
│   └── principal.js         # Lógica general de la página
└── assets/
    ├── fuentes/             # Tipografía Outfit (licencia OFL)
    └── img/                 # Logotipos, íconos y favicons
```

## Ejecutar localmente

No requiere instalación. Opciones:

1. Abre `index.html` directamente en el navegador, o
2. Sirve la carpeta con un servidor local, por ejemplo:

```bash
python -m http.server 8000
```

y visita `http://localhost:8000`.

## Despliegue

El sitio se publica con **GitHub Pages**. Cada cambio enviado a la rama principal se publica automáticamente.

## Personalización

- **Textos e idiomas:** edita las traducciones en `js/idiomas.js`. Los elementos del HTML las usan mediante el atributo `data-i`.
- **Estilos:** modifica `css/estilos.css`.
- **Imágenes:** reemplaza los archivos de `assets/img/` conservando sus nombres.

## Contacto

Dudas o sugerencias: [eliudalatorre.cap@gmail.com](mailto:eliudalatorre.cap@gmail.com)

## Aviso legal

SheetSnap ofrece únicamente estimaciones y no constituye asesoría fiscal, legal ni contable. Confirma tus deducciones con un profesional. SheetSnap no está afiliada, respaldada ni patrocinada por ninguna empresa de transporte o entregas, ni por el IRS o la CRA.

## Licencia

La tipografía Outfit se distribuye bajo la licencia SIL OFL (ver `assets/fuentes/OFL.txt`). El resto del contenido (marca, logotipos y textos) es propiedad de SheetSnap; todos los derechos reservados.
