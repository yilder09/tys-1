# 🔐 Manual de Administrador del Sistema
**Proyecto:** Tortas Y Snak's (tys-1)  
**Autor:** Yilder Duvan Vargas Ruiz  
**Institución:** Corporación Tecnológica Industrial Colombiana (TEINCO)  
**Programa:** Ingeniería de Sistemas — Semestre XI  
**Plataforma Web:** [https://github.com/yilder09/tys-1](https://github.com/yilder09/tys-1)

---

## 1. Propósito y Audiencia
Este manual está dirigido al **propietario y personal de gestión** de la microempresa **Tortas Y Snak's**, permitiéndoles administrar de manera autónoma el catálogo de productos, controlar la disponibilidad para despacho y actualizar la información visible a los clientes y tenderos.

---

## 2. Acceso al Panel de Administración

1. Abra su navegador web e ingrese a la ruta:
   👉 **`http://localhost:3000/admin`** *(o `https://su-dominio.vercel.app/admin` en producción)*.
2. El sistema presentará una pantalla de seguridad solicitando la **contraseña de administrador**.
3. **Credencial de acceso:**
   - Contraseña maestra: `dulceencanto2024` *(o la clave personalizada configurada en el archivo del panel)*.
4. Presione **"Ingresar al Panel"**. Si la clave es correcta, accederá al panel de control interactivo.

---

## 3. Módulos y Funcionalidades del Panel

### 3.1. Resumen General del Catálogo
En la parte superior encontrará indicadores rápidos:
- **Total de Productos Registrados.**
- **Productos Disponibles para Venta.**
- **Productos Destacados en la Portada.**
- **Productos Agotados / En pausa.**

---

### 3.2. Crear un Nuevo Producto
1. Haga clic en el botón superior derecho: **"+ Nuevo Producto"**.
2. Complete el formulario emergente con los siguientes campos:
   - **Nombre del Producto:** Ej: *Torta de Zanahoria & Nuez*.
   - **Categoría:** Seleccione entre *Tortas & Pasteles*, *Paquete Individual* o *Dulces & Snacks*.
   - **Descripción:** Breve reseña de los ingredientes y sabor artesanal.
   - **Porciones / Presentación:** Ej: *10-12 porciones* o *Individual (85g)*.
   - **Ruta o URL de Imagen:** Ruta local en `/productos/nombre.jpg` o URL web segura.
   - **Estado:** Marcar si está disponible para pedidos y si se desea mostrar como producto estrella en la página de inicio (*Destacado*).
3. Haga clic en **"Guardar Producto"**. El producto se añadirá de inmediato al catálogo visible al público.

---

### 3.3. Modificar o Actualizar un Producto Existente
1. Ubique el producto en la tabla o lista del panel.
2. Haga clic en el botón **Editar** (icono de lápiz ✏️).
3. Modifique los datos necesarios (por ejemplo, corregir la descripción o porciones).
4. Haga clic en **"Actualizar"** para aplicar los cambios en tiempo real.

---

### 3.4. Activar o Pausar Disponibilidad (Control de Stock)
- Si un producto se agota durante la jornada de producción:
  1. Localice el producto en la lista.
  2. Alterne el interruptor de **Disponibilidad** (Toggle ON/OFF).
  3. Al desactivarlo, el producto se mostrará en el catálogo público con la etiqueta **"Agotado temporalmente"** y el botón de compra quedará inhabilitado, evitando que los clientes pidan referencias sin existencia.

---

### 3.5. Eliminar un Producto
1. Ubique el producto que ya no se comercializará.
2. Haga clic en el icono de papelera (🗑️).
3. Confirme la acción en el diálogo de seguridad. El producto se retirará del sistema.

---

## 4. Buenas Prácticas de Operación
- **Actualización diaria:** Revise la disponibilidad antes del inicio de las rutas de distribución tienda a tienda (en las mañanas).
- **Control de WhatsApp:** Asegúrese de mantener activa la línea `+57 312 316 2831` en WhatsApp Business para atender con prontitud las cotizaciones entrantes generadas por la web.
- **Cierre de Sesión:** Al terminar las modificaciones, cierre la pestaña del navegador para proteger el acceso administrativo.
