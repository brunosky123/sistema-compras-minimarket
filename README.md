# Minimarket+ — Prototipo web

Prototipo académico del Sistema Integrado de Compras Automatizadas para Minimarkets.

## Requisitos
- Visual Studio Code
- Navegador actualizado (Chrome o Edge recomendado)
- Extensión Live Server para ejecutar el proyecto

## Cómo ejecutar
1. Descomprime `MINIMARKET.zip`.
2. Abre la carpeta `MINIMARKET` desde Visual Studio Code.
3. Instala la extensión **Live Server** si todavía no la tienes.
4. Haz clic derecho en `index.html`.
5. Selecciona **Open with Live Server**.

Se abrirá una dirección local similar a `http://127.0.0.1:5500/`.

## Funcionalidades incluidas
- Navegación de cliente y administrador.
- Catálogo, búsqueda y filtro por categoría.
- Escaneo por código de prueba y cámara compatible.
- Carrito con cantidades y cálculo de total.
- Simulación de pago (Yape/Plin, tarjeta y efectivo).
- Confirmación y comprobante imprimible.
- Historial de compras.
- Panel administrador con métricas.
- Alta, edición y eliminación de productos.
- Actualización de stock al confirmar una compra.
- Persistencia local con LocalStorage.

## Códigos de prueba
- 1001 — Agua San Mateo
- 1002 — Galletas Oreo
- 1003 — Papas Lays
- 1004 — Leche evaporada
- 1005 — Arroz extra
- 1006 — Gaseosa personal
- 1007 — Chocolate barra
- 1008 — Yogurt

## Importante para la exposición
Los pagos son simulados. Los datos se almacenan únicamente en el navegador mediante LocalStorage; no existe conexión a una base de datos ni un backend real. La lectura automática depende de que el navegador admita `BarcodeDetector`; si no, utiliza el campo de código manual.
