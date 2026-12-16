
// Aquí imprimimos las funciones que están en el archivo analitica. Del minireto 2
// pruebas.js: prueba cada función con 3 entradas: completo, un elemento, vacío
const ventas = require("./datos");


const {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad
} = require("./analitica");

console.log("--- valorVenta ---");
console.log(valorVenta(ventas[0]));            // 84000

console.log("--- totalVendido ---");
console.log("Completo:", totalVendido(ventas));         // 985000
console.log("Un elemento:", totalVendido([ventas[0]])); // 84000
console.log("Vacío:", totalVendido([]));                // 0

console.log("--- unidadesVendidas ---");
console.log("Completo:", unidadesVendidas(ventas));         // 21
console.log("Un elemento:", unidadesVendidas([ventas[0]])); // 2
console.log("Vacío:", unidadesVendidas([]));                // 0

console.log("--- ventaMayor ---");
console.log("Completo:", ventaMayor(ventas));         // registro id 10
console.log("Un elemento:", ventaMayor([ventas[0]])); // registro id 1
console.log("Vacío:", ventaMayor([]));                // null

console.log("--- ticketPromedio ---");
console.log("Completo:", ticketPromedio(ventas));         // 89545.4545...
console.log("Un elemento:", ticketPromedio([ventas[0]])); // 84000
console.log("Vacío:", ticketPromedio([]));                // 0

console.log("--- ventasPorCiudad ---");
console.log("Medellín:", ventasPorCiudad(ventas, "Medellín"));        // 356000
console.log("Con espacios:", ventasPorCiudad(ventas, " MEDELLÍN ")); // 356000
console.log("Un elemento:", ventasPorCiudad([ventas[0]], "Medellín")); // 84000
console.log("Vacío:", ventasPorCiudad([], "Medellín"));              // 0