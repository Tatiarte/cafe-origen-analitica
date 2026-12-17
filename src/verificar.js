// verificar.js
// Minireto 3: demuestra que cada versión con métodos (map/filter/reduce)
//             da lo mismo que la versión con ciclo.
// Minireto 7: se amplió al final para comprobar que totalCiudadCadena y
//             totalCiudadUnaPasada devuelven el mismo valor.

const ventas = require("./datos");
const { generarVentas } = require("./generador");

const {
    totalVendido, totalVendidoM,
    unidadesVendidas, unidadesVendidasM,
    ventasPorCiudad, ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    totalCiudadCadena, totalCiudadUnaPasada
} = require("./analitica");

// ========================================================================
// ---- Minireto 3: ciclo vs. métodos ----
// ========================================================================

function comparar(nombre, resultadoCiclo, resultadoMetodo) {
    const estado = resultadoCiclo === resultadoMetodo ? "OK" : "DIFERENTE";
    console.log(`${nombre}: ciclo=${resultadoCiclo} | método=${resultadoMetodo} -> ${estado}`);
}

const entradas = {
    "Completo": ventas,
    "Un elemento": [ventas[0]],
    "Vacío": []
};

for (const [etiqueta, datos] of Object.entries(entradas)) {
    console.log(`\n--- ${etiqueta} ---`);
    comparar("totalVendido", totalVendido(datos), totalVendidoM(datos));
    comparar("unidadesVendidas", unidadesVendidas(datos), unidadesVendidasM(datos));
    comparar("ventasPorCiudad", ventasPorCiudad(datos, "Medellín"), ventasPorCiudadM(datos, "Medellín"));
    comparar("ventasPorCiudad (espacios)", ventasPorCiudad(datos, " MEDELLÍN "), ventasPorCiudadM(datos, " MEDELLÍN "));
}

// ---- Agrupaciones y rankings ----
console.log("\n--- totalPorCiudad ---");
console.log(totalPorCiudad(ventas));

// "Bogotá" y "Bogotá " deben caer en el mismo grupo: agregamos una venta de prueba (copia, sin tocar datos.js)
const conEspacios = [...ventas, { ...ventas[1], id: 99, ciudad: "Bogotá " }];
const cantidadCiudades = Object.keys(totalPorCiudad(conEspacios)).length;
console.log("Ciudades con 'Bogotá ' extra:", cantidadCiudades, cantidadCiudades === 4 ? "-> OK" : "-> DIFERENTE");

console.log("\n--- unidadesPorProducto ---");
console.log(unidadesPorProducto(ventas));

console.log("\n--- topProductosPorValor(ventas, 3) ---");
console.log(topProductosPorValor(ventas, 3));

// ---- El arreglo original conserva su orden ----
const idsAntes = [...ventas].map(v => v.id).join(",");
topProductosPorValor(ventas, 3);
totalPorCiudad(ventas);
unidadesPorProducto(ventas);
const idsDespues = ventas.map(v => v.id).join(",");
console.log("\nOrden original conservado:", idsAntes === idsDespues ? "OK" : "DIFERENTE");

// ========================================================================
// ---- Minireto 7: cadena vs. una pasada ----
// ========================================================================
console.log("\n--- totalCiudad: cadena vs. una pasada ---");
comparar("Día 1, Medellín (con 'medellín' sucio)", totalCiudadCadena(ventas, "Medellín"), totalCiudadUnaPasada(ventas, "Medellín"));
comparar("Día 1, ' MEDELLÍN '", totalCiudadCadena(ventas, " MEDELLÍN "), totalCiudadUnaPasada(ventas, " MEDELLÍN "));
comparar("Vacío", totalCiudadCadena([], "Medellín"), totalCiudadUnaPasada([], "Medellín"));

const grandes = generarVentas(10000);
for (const ciudad of ["Medellín", "Bogotá", "Cali", "Pereira"]) {
    comparar(`n=10000, ${ciudad}`, totalCiudadCadena(grandes, ciudad), totalCiudadUnaPasada(grandes, ciudad));
}