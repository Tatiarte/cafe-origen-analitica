// verificar.js: se crea para el Minireto 3 -- demuestra que cada versión con métodos da lo mismo que la versión con ciclo

const ventas = require("./datos");
const {
    totalVendido, totalVendidoM,
    unidadesVendidas, unidadesVendidasM,
    ventasPorCiudad, ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor
} = require("./analitica");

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