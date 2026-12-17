// ==================================================================
// ARCHIVO COMPLEMENTARIO: NO ES PARTE DE LO QUE PIDE EL MINIRETO 8
// ------------------------------------------------------------------
// El enunciado no pide este archivo. Se agrega por decisión propia
// para obtener el tiempo medido de cada función con n = 10.000 y
// llenar la tabla de RENDIMIENTO.md con evidencia.
// ==================================================================
const { generarVentas } = require("./generador");
const a = require("./analitica");

const N = 10000;
const ventas = generarVentas(N);

// Mediana de varias repeticiones, para reducir el ruido
function medir(nombre, funcion, repeticiones) {
    funcion();                                   // calentamiento
    const tiempos = [];
    for (let r = 0; r < repeticiones; r++) {
        const inicio = performance.now();
        funcion();
        tiempos.push(performance.now() - inicio);
    }
    tiempos.sort((x, y) => x - y);
    const mediana = tiempos[Math.floor(tiempos.length / 2)];
    return { función: nombre, "mediana (ms)": Number(mediana.toFixed(3)) };
}

const filas = [
    medir("valorVenta (1 venta)", () => a.valorVenta(ventas[0]), 1000),
    medir("normalizarCiudad (1 texto)", () => a.normalizarCiudad("medellín "), 1000),
    medir("totalVendido", () => a.totalVendido(ventas), 50),
    medir("unidadesVendidas", () => a.unidadesVendidas(ventas), 50),
    medir("ventaMayor", () => a.ventaMayor(ventas), 50),
    medir("ticketPromedio", () => a.ticketPromedio(ventas), 50),
    medir("ventasPorCiudad", () => a.ventasPorCiudad(ventas, "Medellín"), 50),
    medir("totalVendidoM", () => a.totalVendidoM(ventas), 50),
    medir("unidadesVendidasM", () => a.unidadesVendidasM(ventas), 50),
    medir("ventasPorCiudadM", () => a.ventasPorCiudadM(ventas, "Medellín"), 50),
    medir("totalPorCiudad", () => a.totalPorCiudad(ventas), 50),
    medir("unidadesPorProducto", () => a.unidadesPorProducto(ventas), 50),
    medir("topProductosPorValor", () => a.topProductosPorValor(ventas, 3), 50),
    medir("ventasDelDia", () => a.ventasDelDia(ventas, "2026-09-15"), 50),
    medir("clientesRecurrentes", () => a.clientesRecurrentes(ventas), 5),
    medir("totalCiudadCadena", () => a.totalCiudadCadena(ventas, "Medellín"), 50),
    medir("totalCiudadUnaPasada", () => a.totalCiudadUnaPasada(ventas, "Medellín"), 50),
    medir("generarVentas", () => require("./generador").generarVentas(N), 20)
];

console.log(`Tiempo medido con n = ${N} (mediana de varias repeticiones)`);
console.table(filas);