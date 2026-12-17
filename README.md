# SheetSnap

Sitio web oficial de **SheetSnap**, la app Android para escanear recibos, registrar millas/kilómetros y estimar tu ganancia neta. Está pensada para trabajadores independientes y conductores de plataformas (rideshare y entregas).

El sitio es estático (HTML, CSS y JavaScript puro, sin dependencias ni proceso de compilación) y está alojado en GitHub Pages.

## Páginas

| Archivo | Descripción |
|---|---|
| `index.html` | Página principal: presentación y características de la app |
| `privacidad.html` | Política de privacidad (incluye uso de datos de Google, alcances `drive.file` y `drive.appdata`, y Firebase Crashlytics) |
| `terminos.html` | Términos de servicio (suscripción, pagos y cancelación vía Google Play) |

## Características de la app

- **Escáner de recibos sin conexión:** lee comercio, total y fecha con reconocimiento de texto en el dispositivo (linterna, enfoque al tocar, edición/eliminación de tickets pendientes y fotos procesadas solo en memoria).
- **Vehículos y control de renta:** 6 tipos de vehículo (autos y motocicletas de gasolina o eléctricos/PHEV, propios o rentados/arrendados) y seguimiento de pago mensual de renta.
- **Reglas fiscales de EE. UU. y Canadá:** tarifa estándar editable del IRS (con tramos por fecha) para autos propios en EE. UU.; gastos reales, desgaste estimado y lecturas anuales de odómetro para Canadá, motocicletas y vehículos rentados.
- **Sincronización con Google Sheets y resumen fiscal:** libros anuales separados por país con pestañas de Turnos, Tickets y Resumen Fiscal (Schedule C en EE. UU. y Formulario T2125 de la CRA en Canadá).
- **Ganancia neta estimada por hora:** después de gastos deducibles y tarifa IRS, desgaste estimado o abono de renta.
- **Control de turnos e historial:** inicio/cierre de turnos, historial y cola de sincronización pendiente sin conexión.
- **Personalización y respaldo:** temas (claro, oscuro, sistema y programado), idiomas (`EN-US`, `EN-CA`, `ES`), formatos regionales y respaldo automático de ajustes principales en `appDataFolder`.
- Prueba gratuita de 17 días; después requiere suscripción mediante Google Play (con 7 días de gracia sin conexión).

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
