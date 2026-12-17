// tiempos.js Se crea para medir milisegundos, se ejecuta y mide la función del Mini Reto 6 con diferentes tamaños
// verifica clientesRecurrentes y mide su tiempo real
// ==================================================================
// ARCHIVO COMPLEMENTARIO: NO ES PARTE DE LO QUE PIDE EL MINIRETO 6
// ------------------------------------------------------------------
// El enunciado no pide un archivo con este nombre. Se agrega por
// decisión propia para:
//   1. Verificar que clientesRecurrentes devuelve C01, C02 y C03
//      con los 12 datos del Día 1.
//   2. Medir su tiempo real (console.time / console.timeEnd) con
//      n = 1.000, 2.000, 4.000, 8.000 y 16.000, y mantener las
//      mediciones separadas de analitica.js.
// Para la estimación del reto se ejecutó una vez con [100000]:
// tardó 76,9 s. Se deja con los cinco tamaños para que la ejecución
// normal sea rápida.
// ==================================================================

const ventas = require("./datos");
const { generarVentas } = require("./generador");
const { clientesRecurrentes } = require("./analitica");

// ---- 1. Correctitud con los 12 datos del Día 1 ----
const resultado = clientesRecurrentes(ventas);
console.log("Recurrentes (Día 1):", resultado);
console.log("Esperado C01, C02, C03:",
    resultado.join(",") === "C01,C02,C03" ? "OK" : "DIFERENTE");

// ---- 2. Medición de tiempo ----
// Para la estimación del reto se ejecutó una vez con [100000]: tardó 76,9 s.
// Se deja con los cinco tamaños para que la ejecución normal sea rápida.
const TAMANOS = [1000, 2000, 4000, 8000, 16000];

// Calentamiento: evita que la primera medición cargue con el arranque del motor
clientesRecurrentes(generarVentas(500));

const tabla = [];
let anterior = null;
for (const n of TAMANOS) {
    const datos = generarVentas(n);

    console.time(`n=${n}`);                 // esto es lo que pide el reto
    const inicio = performance.now();       // el mismo tiempo, como número para la tabla
    clientesRecurrentes(datos);
    const ms = performance.now() - inicio;
    console.timeEnd(`n=${n}`);

    tabla.push({
        n,
        "tiempo (ms)": Number(ms.toFixed(2)),
        "veces vs. anterior": anterior === null ? "-" : "x" + (ms / anterior).toFixed(2)
    });
    anterior = ms;
}

console.log("\nTiempo de clientesRecurrentes según n");
console.table(tabla);