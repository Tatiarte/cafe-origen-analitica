// recurrentes.js: Mini Reto 9, verifica y mide las tres versiones de clientes recurrentes
// (original con ciclos anidados, con Set y con Map)
// ==================================================================
// Qué hace:
//   1. Verifica que las tres versiones devuelven los mismos clientes con
//      los 12 datos del Día 1 y con 5.000 ventas generadas. Como el orden
//      puede cambiar entre versiones, se comparan los resultados ORDENADOS.
//   2. Mide el tiempo de las tres versiones con 1.000, 10.000 y 100.000
//      ventas. La original solo hasta 10.000: con 100.000 ya se midió en
//      el Minireto 6 y tardó 76,9 s, no es razonable repetirlo.
// ==================================================================

const ventasDia1 = require("./datos");
const { generarVentas } = require("./generador");
const {
    clientesRecurrentes,
    clientesRecurrentesSet,
    clientesRecurrentesMap,
    comprasPorCliente
} = require("./analitica");

// Copia ordenada: [...arr] para no modificar el resultado original con sort
function ordenado(arr) {
    return [...arr].sort().join(",");
}

// ---- 1. Verificación ----
function verificar(nombre, ventas) {
    const original = ordenado(clientesRecurrentes(ventas));
    const conSet = ordenado(clientesRecurrentesSet(ventas));
    const conMap = ordenado(clientesRecurrentesMap(ventas));
    const iguales = original === conSet && original === conMap;
    console.log(`${nombre}: ${clientesRecurrentesSet(ventas).length} recurrentes -> ${iguales ? "OK" : "DIFERENTE"}`);
}

console.log("--- Verificación (resultados ordenados) ---");
console.log("Día 1, original:", clientesRecurrentes(ventasDia1));
console.log("Día 1, Set:     ", clientesRecurrentesSet(ventasDia1));
console.log("Día 1, Map:     ", clientesRecurrentesMap(ventasDia1));
console.log("Día 1, compras por cliente:", comprasPorCliente(ventasDia1));
verificar("Día 1 (12 ventas)", ventasDia1);
verificar("5.000 ventas generadas", generarVentas(5000));
verificar("Arreglo vacío", []);

// ---- 2. Medición de tiempo ----
const TAMANOS = [1000, 10000, 100000];
const LIMITE_ORIGINAL = 10000;   // la original no se ejecuta por encima de este n

// Mide una función con console.time (lo que pide el reto) y devuelve los ms
function medir(etiqueta, funcion, ventas) {
    console.time(etiqueta);
    const inicio = performance.now();
    funcion(ventas);
    const ms = performance.now() - inicio;
    console.timeEnd(etiqueta);
    return Number(ms.toFixed(2));
}

// Calentamiento: evita que la primera medición cargue con el arranque del motor
const calentamiento = generarVentas(500);
clientesRecurrentes(calentamiento);
clientesRecurrentesSet(calentamiento);
clientesRecurrentesMap(calentamiento);

console.log("\n--- Tiempos ---");
const tabla = [];
for (const n of TAMANOS) {
    const ventas = generarVentas(n);
    tabla.push({
        n,
        "original (ms)": n <= LIMITE_ORIGINAL
            ? medir(`original n=${n}`, clientesRecurrentes, ventas)
            : "no se ejecuta (76,9 s en el Minireto 6)",
        "Set (ms)": medir(`Set n=${n}`, clientesRecurrentesSet, ventas),
        "Map (ms)": medir(`Map n=${n}`, clientesRecurrentesMap, ventas)
    });
}

console.log("\nTiempo de clientes recurrentes según n");
console.table(tabla);
