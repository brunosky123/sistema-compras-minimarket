# Sistema Integrado de Compras Automatizadas para Minimarkets
## Descripción
Proyecto académico orientado a facilitar las compras presenciales en minimarkets mediante un sistema que permita consultar productos, revisar su disponibilidad y organizar una compra de forma autónoma.
La propuesta busca reducir los tiempos de espera y facilitar la gestión de productos e inventario.
## Objetivo
Desarrollar un sistema que permita a los clientes consultar productos y realizar una compra desde una interfaz digital, mientras el personal administrador mantiene actualizado el catálogo y el stock.
## Funcionalidades consideradas
- Consulta de productos, precios y disponibilidad.
- Búsqueda de productos por nombre o categoría.
- Consulta mediante código QR.
- Carrito de compras con cálculo del total.
- Simulación del proceso de pago.
- Gestión administrativa de productos y existencias.
- Consulta de ventas y reportes.
## Tecnologías del proyecto
- **PHP** para la lógica de la aplicación.
- **MySQL o MariaDB** para la base de datos.
- **HTML y CSS** para la interfaz.
- **XAMPP** como entorno local de desarrollo.
- **Git y GitHub** para el control de versiones y el trabajo colaborativo.
- **GitHub Actions** para automatizar la verificación y preparación de archivos del repositorio.
## GitHub Actions
El repositorio cuenta con un flujo de trabajo ubicado en:
`.github/workflows/entrega-continua.yml`
El flujo se ejecuta al enviar cambios a la rama `main`, al abrir o actualizar una solicitud de integración hacia `main`, y también puede iniciarse manualmente.
Actualmente, el flujo:
1. Obtiene los archivos del repositorio.
2. Comprueba que `index.html` exista y no esté vacío.
3. Guarda `index.html` y `README.md` como un artefacto descargable llamado `sistema-compras-minimarket`.
El resultado de cada ejecución se puede consultar en la pestaña **Actions** del repositorio.
## Alcance
El sistema está orientado a la compra presencial en minimarkets. El pago se considera simulado y no representa una transacción bancaria real.
## Integrantes
- Ccencho Tipismana Bruno Fernando Jose
- Gutierrez Salas Milagros Maria de los Angeles
- Santos Lizano Dennys
- Sánchez Huaylinos, Angie Noemi
