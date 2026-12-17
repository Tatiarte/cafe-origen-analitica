// medir.js: cuenta operaciones de cada función con distintos tamaños de n
// Archivo creado del Mini Reto 5 para contar operaciones


const { generarVentas } = require("./generador");
const {
    totalVendido,
    totalVendidoOps,
    ventaMayorOps,
    totalPorCiudadOps,
    primeraVenta
} = require("./analitica");

const TAMANOS = [100, 1000, 10000, 100000];

// Corre una función con un contador nuevo y devuelve cuántas operaciones hizo
function contar(funcion, ventas) {
    const contador = { operaciones: 0 };
    funcion(ventas, contador);
    return contador.operaciones;
}

const tabla = [];
for (const n of TAMANOS) {
    const ventas = generarVentas(n);

    // Comprobaciones de que el generador y la versión instrumentada son correctas
    if (ventas.length !== n) console.log(`ERROR: se pidieron ${n} ventas y hay ${ventas.length}`);
    const resultadoOps = totalVendidoOps(ventas, { operaciones: 0 });
    if (resultadoOps !== totalVendido(ventas)) console.log(`ERROR: totalVendidoOps difiere en n=${n}`);

    tabla.push({
        n,
        totalVendido: contar(totalVendidoOps, ventas),
        ventaMayor: contar(ventaMayorOps, ventas),
        totalPorCiudad: contar(totalPorCiudadOps, ventas),
        primeraVenta: contar(primeraVenta, ventas)
    });
}

console.log("Operaciones por función según el tamaño n");
console.table(tabla);

// Cuánto crece cada función respecto al tamaño anterior (n x10)
const crecimiento = [];
for (let i = 1; i < tabla.length; i++) {
    const antes = tabla[i - 1];
    const ahora = tabla[i];
    crecimiento.push({
        "de n a n": `${antes.n} -> ${ahora.n}`,
        totalVendido: "x" + ahora.totalVendido / antes.totalVendido,
        ventaMayor: "x" + ahora.ventaMayor / antes.ventaMayor,
        totalPorCiudad: "x" + ahora.totalPorCiudad / antes.totalPorCiudad,
        primeraVenta: "x" + ahora.primeraVenta / antes.primeraVenta
    });
}
console.log("\nFactor de crecimiento cuando n se multiplica por 10");
console.table(crecimiento);