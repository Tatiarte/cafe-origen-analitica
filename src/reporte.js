// reporte.js: reporte de negocio v0.1 (se ejecuta sin abrir el código)
// para cumplir el Mini Reto 4 y presentar la primera versión de Café Origen 

const ventas = require("./datos");
const {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia
} = require("./analitica");

const ANCHO = 56;
const COL_ETIQUETA = 34;

// ---------- Utilidades de formato ----------
const pesos = valor => "$ " + valor.toLocaleString("es-CO", { maximumFractionDigits: 0 });

function titulo(texto) {
    console.log("\n" + "=".repeat(ANCHO));
    console.log(texto.toUpperCase());
    console.log("=".repeat(ANCHO));
}

function fila(etiqueta, valor) {
    console.log(`${etiqueta.padEnd(COL_ETIQUETA)}${String(valor).padStart(ANCHO - COL_ETIQUETA)}`);
}

function textoMayor(venta) {
    if (venta === null) return "Sin ventas";
    return `#${venta.id} (${pesos(valorVenta(venta))})`;
}

// ---------- Encabezado ----------
console.log("CAFÉ ORIGEN - REPORTE DE VENTAS v0.1");

// ---------- 1. Resumen general ----------
titulo("1. Resumen general");
fila("Registros analizados", ventas.length);
fila("Total vendido", pesos(totalVendido(ventas)));
fila("Unidades vendidas", unidadesVendidas(ventas));
fila("Ticket promedio", pesos(ticketPromedio(ventas)));
fila("Venta más grande", textoMayor(ventaMayor(ventas)));

// ---------- 2. Ventas por ciudad ----------
titulo("2. Ventas por ciudad");
Object.entries(totalPorCiudad(ventas))
    .sort((a, b) => b[1] - a[1])                 // ordena la copia que crea Object.entries
    .forEach(([ciudad, total]) => fila(ciudad, pesos(total)));

// ---------- 3. Unidades por producto ----------
titulo("3. Unidades por producto");
Object.entries(unidadesPorProducto(ventas))
    .sort((a, b) => b[1] - a[1])
    .forEach(([producto, unidades]) => fila(producto, unidades));

// ---------- 4. Top 3 por valor ----------
titulo("4. Top 3 productos por valor");
topProductosPorValor(ventas, 3)
    .forEach((item, i) => fila(`${i + 1}. ${item.producto}`, pesos(item.valor)));

// ---------- 5. Resumen de un día ----------
titulo("5. Resumen por día");

function resumenDia(fecha) {
    const d = ventasDelDia(ventas, fecha);
    console.log(`\nDía ${d.fecha}`);
    if (d.ventas === 0) {
        console.log("  (Sin ventas registradas este día)");
    }
    fila("  Ventas registradas", d.ventas);
    fila("  Unidades", d.unidades);
    fila("  Total vendido", pesos(d.total));
    fila("  Ticket promedio", pesos(d.ticketPromedio));
    fila("  Venta más grande", textoMayor(d.mayor));
}

resumenDia("2026-09-05");   // día con ventas
resumenDia("2026-09-07");   // día sin ventas

console.log("\n" + "=".repeat(ANCHO));
console.log("Fin del reporte");