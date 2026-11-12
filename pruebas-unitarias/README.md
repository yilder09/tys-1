# 🧪 Informe de Pruebas Unitarias, Integración y Evidencias Visuales
## Tortas y Snak's (TyS) — Andrés Suárez
**Proyecto Productivo — Alternativa de Grado (TEINCO / SIIANTEC)**  
**Autor:** Yilder Duvan Vargas Ruiz (Semestre IX, Ingeniería de Sistemas)  
**Fecha de Ejecución:** Noviembre 2026  
**Entorno de Pruebas:** Localhost & Vercel Edge Production

---

## 1. Resumen Ejecutivo de la Evaluación
Se diseñó y ejecutó una suite integral de pruebas unitarias, de integración y de usabilidad visual sobre la plataforma web de **Tortas y Snak's**. El objetivo primordial consistió en validar la robustez del modelo de datos, la persistencia en servidor del catálogo, la canalización de pedidos hacia WhatsApp, el control de acceso en el panel administrativo, y la adaptabilidad ergonómica de la interfaz en dispositivos móviles.

- **Total de Pruebas Unitarias Automatizadas:** 12 / 12 Aprobadas (100% de éxito).
- **Pruebas de Conexión de API:** Endpoints `/api/productos` y `/api/chatbot` verificados con códigos HTTP 200 OK.
- **Evidencias Visuales Capturadas:** 7 capturas de pantalla en alta resolución cubriendo todo el espectro del sitio web (vistas de escritorio 1366x768 y vistas móviles 390x844).

---

## 2. Matriz de Resultados de Pruebas Unitarias Automatizadas

| ID | Módulo / Componente | Descripción de la Prueba | Resultado Esperado | Estado |
| :---: | :--- | :--- | :--- | :---: |
| **TU-01** | Persistencia de Datos | Verificación de existencia del archivo `src/data/productos-db.json` | Archivo presente y accesible en disco | **PASÓ ✅** |
| **TU-02** | Catálogo Global | Validación de arreglo no vacío de productos registrados | Arreglo válido con longitud > 0 | **PASÓ ✅** |
| **TU-03** | Modelo `Producto` | Integridad de atributos obligatorios (`id`, `nombre`, `precio > 0`, `porciones`) | Todos los productos cumplen el esquema tipado | **PASÓ ✅** |
| **TU-04** | Líneas de Negocio | Cobertura en las 3 líneas estratégicas (`tortas`, `individual`, `dulces`) | Al menos un producto por categoría | **PASÓ ✅** |
| **TU-05** | Carrito de Compras | Cálculo aritmético exacto de subtotales y acumulado | `(precio * cantidad) == total` sin descuadres | **PASÓ ✅** |
| **TU-06** | Contador de Ítems | Sumatoria de unidades globales en el badge flotante | Contador reactivo sincronizado | **PASÓ ✅** |
| **TU-07** | Integración WhatsApp | Construcción de URL base universal (`wa.me/573123162831?text=...`) | Formato compatible con WhatsApp Web y móvil | **PASÓ ✅** |
| **TU-08** | Serialización URI | Codificación RFC 3986 para nombres con acentos y emojis | Ningún carácter corrompido en el mensaje | **PASÓ ✅** |
| **TU-09** | Desglose de Orden | Inclusión del total estimado y notas en el cuerpo del mensaje | Mensaje estructurado con saludo y total | **PASÓ ✅** |
| **TU-10** | Autenticación Admin | Validación de acceso con contraseña maestra autorizada | Acceso concedido (`autenticado = true`) | **PASÓ ✅** |
| **TU-11** | Seguridad en Admin | Rechazo ante intentos de inicio con contraseñas inválidas | Acceso denegado con alerta visual | **PASÓ ✅** |
| **TU-12** | Optimización Multimedia | Algoritmo de escalado proporcional de fotos a máx. 800px (<60KB) | Redimensionamiento correcto sin desbordar cuota | **PASÓ ✅** |

---

## 3. Evidencias Visuales y Pruebas de Interfaz (Todo el Espacio del Sitio Web)

### 📸 Prueba 1: Página de Inicio en Escritorio (Hero & Trayectoria)
* **Objetivo:** Verificar la presentación institucional, degradados de marca, badge de don Andrés Suárez y accesos rápidos de compra.
* **Resultado:** Despliegue fluido con degradado rojo rubí, estadísticas históricas (+14 Años) y botones de acción destacados.
![Página de Inicio Escritorio](capturas/01_inicio_escritorio.png)

---

### 📱 Prueba 2: Página de Inicio en Dispositivo Móvil (Diseño Amigable y Espacioso)
* **Objetivo:** Validar que los elementos en pantalla pequeña (390x844) no se vean amontonados ni cortados.
* **Resultado:** Títulos proporcionales, botones apilados ergonómicamente con área táctil cómoda (`min-height: 44px`) y espaciado generoso entre secciones.
<div align="center">
  <img src="capturas/02_inicio_movil_amigable.png" width="360" alt="Inicio Móvil Amigable" />
</div>

---

### 📸 Prueba 3: Catálogo Oficial en Escritorio (Filtros y Tarjetas)
* **Objetivo:** Evaluar el filtrado instantáneo por categorías y la búsqueda en tiempo real.
* **Resultado:** Respuesta inmediata en DOM (<50 ms) sin parpadeo de página, precios destacados en formato colombiano y badges de presentación.
![Catálogo Oficial Escritorio](capturas/03_catalogo_escritorio.png)

---

### 📱 Prueba 4: Catálogo en Dispositivo Móvil (Pestañas con Desplazamiento Táctil)
* **Objetivo:** Comprobar la experiencia de usuario táctil al filtrar categorías en smartphones.
* **Resultado:** Barra horizontal de categorías deslizable suavemente con el pulgar (*horizontal touch scroll*), eliminando el amontonamiento vertical anterior.
<div align="center">
  <img src="capturas/04_catalogo_movil_filtros.png" width="360" alt="Catálogo Móvil Filtros" />
</div>

---

### 📸 Prueba 5: Sección Sobre Nosotros y Flota de Distribución TAT
* **Objetivo:** Comprobar la exhibición de la historia de Andrés Suárez, valores de calidad y fotografías de los vehículos de reparto en Mosquera.
* **Resultado:** Renderizado nítido de la historia institucional, compromiso de frescura y vehículos de distribución.
![Sobre Nosotros y Flota](capturas/05_nosotros_historia_flota.png)

---

### 📱 Prueba 6: Sección Nosotros en Móvil
* **Objetivo:** Asegurar que los bloques de historia, valores y fotografías se adapten de forma vertical sin deformaciones.
* **Resultado:** Lectura cómoda, tarjetas alineadas verticalmente y tipografía legible sin necesidad de zoom.
<div align="center">
  <img src="capturas/06_nosotros_movil.png" width="360" alt="Nosotros Móvil" />
</div>

---

### 🔒 Prueba 7: Panel de Administración Seguro (`/admin`)
* **Objetivo:** Probar el modal de autenticación con contraseña enmascarada (oculta con puntos), botón de alternancia tipo ojo y protección contra autocompletado en navegadores.
* **Resultado:** Campo protegido con `type="password"`, sin filtraciones de credenciales en el DOM y acceso verificado al panel con previsualización en vivo (*Live Preview*).
![Panel de Administración Login](capturas/07_admin_login_protegido.png)

---

## 4. Instrucciones para Ejecutar las Pruebas

Para reproducir y ejecutar las pruebas unitarias automatizadas en cualquier equipo:

```bash
# 1. Posicionarse en la carpeta raíz del proyecto
cd pasteleria-catalogo

# 2. Ejecutar el script automatizado de pruebas
node pruebas-unitarias/ejecutar-pruebas.js
```

Para regenerar las capturas de pantalla de forma desatendida mediante el navegador Edge/Chrome en modo headless:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/capture_screenshots.ps1
```
