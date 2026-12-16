
// Aquí imprimimos las funciones que están en el archivo analitica. Del minireto 2

const ventas = require("./datos");
const { totalVendido } = require("./analitica");

console.log("Completo:", totalVendido(ventas));      // 985000
console.log("Un elemento:", totalVendido([ventas[0]])); // 84000
console.log("Vacío:", totalVendido([]));             // 0

console.log(ventaMayor(ventas));        // registro id 10
console.log(ventaMayor([ventas[0]]));   // registro id 1 (el único)
console.log(ventaMayor([]));            // null

console.log(ticketPromedio(ventas));        // 89545.4545...
console.log(ticketPromedio([ventas[0]]));   // 84000
console.log(ticketPromedio([]));            // 0

console.log(ventasPorCiudad(ventas, "Medellín"));        // 356000
console.log(ventasPorCiudad(ventas, " MEDELLÍN "));      // 356000
console.log(ventasPorCiudad([ventas[0]], "Medellín"));   // 84000
console.log(ventasPorCiudad([], "Medellín"));            // 0