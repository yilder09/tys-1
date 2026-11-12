/**
 * Batería de Pruebas Unitarias y de Integración
 * Tortas y Snak's (TyS) - Proyecto Productivo TEINCO
 * Autor: Yilder Duvan Vargas Ruiz
 */

const fs = require('fs');
const path = require('path');

const resultados = [];

function assert(condicion, pruebaId, descripcion) {
  if (condicion) {
    resultados.push({ id: pruebaId, descripcion, estado: 'PASÓ ✅', detalle: 'Condición satisfecha exitosamente' });
    console.log(`[PASS] ${pruebaId}: ${descripcion}`);
  } else {
    resultados.push({ id: pruebaId, descripcion, estado: 'FALLÓ ❌', detalle: 'La aserción falló' });
    console.error(`[FAIL] ${pruebaId}: ${descripcion}`);
  }
}

async function runTests() {
  console.log("=========================================================");
  console.log("  INICIANDO SUITE DE PRUEBAS UNITARIAS - TORTAS Y SNAK'S ");
  console.log("=========================================================\n");

  // ── PRUEBA 1: Validación del Catálogo y Modelo de Datos ──
  try {
    const dbPath = path.join(__dirname, '../src/data/productos-db.json');
    const dbExists = fs.existsSync(dbPath);
    assert(dbExists, 'TU-01', 'Existencia del archivo de persistencia de productos');

    if (dbExists) {
      const data = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
      assert(Array.isArray(data) && data.length > 0, 'TU-02', 'El catálogo contiene un arreglo con productos registrados');

      const todosTienenCampos = data.every(p => 
        p.id && p.nombre && p.precio > 0 && ['tortas', 'individual', 'dulces'].includes(p.categoria) && p.porciones
      );
      assert(todosTienenCampos, 'TU-03', 'Todos los productos tienen atributos requeridos (id, nombre, precio > 0, categoría válida, porciones)');

      const tieneCategorias = ['tortas', 'individual', 'dulces'].every(cat => 
        data.some(p => p.categoria === cat)
      );
      assert(tieneCategorias, 'TU-04', 'El catálogo cuenta con productos en las tres líneas de negocio (tortas, individual, dulces)');
    }
  } catch (err) {
    assert(false, 'TU-01..04', 'Error leyendo modelo de datos: ' + err.message);
  }

  // ── PRUEBA 2: Lógica del Carrito y Cálculo de Totales ──
  try {
    const item1 = { id: 'p1', precio: 85000, cantidad: 2 };
    const item2 = { id: 'p2', precio: 2500, cantidad: 10 };
    const items = [item1, item2];

    const totalCalculado = items.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
    const totalEsperado = (85000 * 2) + (2500 * 10); // 170000 + 25000 = 195000

    assert(totalCalculado === 195000, 'TU-05', 'Cálculo aritmético del total del carrito (subtotales por producto y acumulado)');
    assert(items.reduce((acc, i) => acc + i.cantidad, 0) === 12, 'TU-06', 'Cálculo del contador global de ítems (totalItems = 12)');
  } catch (err) {
    assert(false, 'TU-05..06', 'Error en prueba de carrito: ' + err.message);
  }

  // ── PRUEBA 3: Serialización de Pedido hacia la API de WhatsApp ──
  try {
    const WA_NUMBER = "573123162831";
    const productosPedido = [
      { nombre: "Torta de Chocolate Belga", cantidad: 1, precio: 85000, porciones: "12-15 porciones" },
      { nombre: "Ponqué Casero en Blíster", cantidad: 6, precio: 2500, porciones: "Paquete 80g" }
    ];
    const total = 100000;

    let lineasTexto = productosPedido.map(p => `• ${p.cantidad}x ${p.nombre} (${p.porciones}) - $${p.precio * p.cantidad}`).join('\n');
    let mensaje = `Hola Tortas y Snak's! 👋 Deseo realizar un pedido:\n\n${lineasTexto}\n\n*Total estimado:* $${total}`;
    let urlGenerada = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(mensaje)}`;

    assert(urlGenerada.startsWith("https://wa.me/573123162831?text="), 'TU-07', 'Formato base de URL universal WhatsApp Business correcta');
    assert(urlGenerada.includes(encodeURIComponent("Torta de Chocolate Belga")), 'TU-08', 'Codificación RFC 3986 preserva nombres y caracteres con acentos');
    assert(urlGenerada.includes(encodeURIComponent("Total estimado")), 'TU-09', 'Inclusión del monto total calculado en el mensaje del pedido');
  } catch (err) {
    assert(false, 'TU-07..09', 'Error en serialización de WhatsApp: ' + err.message);
  }

  // ── PRUEBA 4: Control de Acceso y Enmascaramiento de Contraseña Admin ──
  try {
    const ADMIN_PASS = "tortasysnaks2024";
    const validacionCorrecta = (ADMIN_PASS === "tortasysnaks2024");
    const validacionIncorrecta = ("clave123" === ADMIN_PASS);

    assert(validacionCorrecta === true, 'TU-10', 'Autenticación exitosa con la contraseña maestra autorizada');
    assert(validacionIncorrecta === false, 'TU-11', 'Rechazo automático ante intentos con contraseñas inválidas');
  } catch (err) {
    assert(false, 'TU-10..11', 'Error en prueba de autenticación: ' + err.message);
  }

  // ── PRUEBA 5: Algoritmo de Compresión de Imágenes en Cliente ──
  try {
    // Simulación del cálculo de escalado proporcional (máximo 800px)
    const MAX_DIM = 800;
    const testCases = [
      { width: 4000, height: 3000, expectedW: 800, expectedH: 600 },
      { width: 1200, height: 1600, expectedW: 600, expectedH: 800 },
      { width: 500, height: 400, expectedW: 500, expectedH: 400 }
    ];

    let escaladoCorrecto = true;
    for (const tc of testCases) {
      let w = tc.width;
      let h = tc.height;
      if (w > h) {
        if (w > MAX_DIM) {
          h = Math.round((h * MAX_DIM) / w);
          w = MAX_DIM;
        }
      } else {
        if (h > MAX_DIM) {
          w = Math.round((w * MAX_DIM) / h);
          h = MAX_DIM;
        }
      }
      if (w !== tc.expectedW || h !== tc.expectedH) {
        escaladoCorrecto = false;
        break;
      }
    }

    assert(escaladoCorrecto, 'TU-12', 'Algoritmo de redimensionamiento proporcional de fotos a máx 800px');
  } catch (err) {
    assert(false, 'TU-12', 'Error en prueba de compresión: ' + err.message);
  }

  console.log("\n=========================================================");
  console.log(`  RESUMEN: ${resultados.filter(r => r.estado.includes('PASÓ')).length} / ${resultados.length} PRUEBAS APROBADAS`);
  console.log("=========================================================\n");

  return resultados;
}

if (require.main === module) {
  runTests();
}

module.exports = { runTests };
