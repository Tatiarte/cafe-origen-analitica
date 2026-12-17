// ========================================================================
// ARCHIVO COMPLEMENTARIO: NO ES PARTE DE LO QUE PIDE EL MINIRETO 4
// ------------------------------------------------------------------
// El enunciado no pide este archivo. Se agrega por decisión propia
// por dos razones:
//   1. Reproducir los dos errores reportados por la gerente
//      (ciudad duplicada y NaN en un día sin ventas), usando versiones
//      "ingenuas" que representan la versión preliminar del compañero.
//   2. Mantener el orden: así analitica.js queda solo con las
//      funciones correctas y las pruebas de depuración viven aparte.
// Las funciones "Ingenuo" existen exclusivaamente para demostrar el error.
// No se usan en reporte.js ni en ningún otro archivo del proyecto.
// =========================================================================


const ventas = require("./datos");
const { totalPorCiudad, ticketPromedio } = require("./analitica");

// ---- Versión preliminar (con los defectos) ----
function totalPorCiudadIngenuo(lista) {
    return lista.reduce((acc, venta) => {
        acc[venta.ciudad] = (acc[venta.ciudad] || 0) + venta.cantidad * venta.precio;  // clave sin normalizar
        return acc;
    }, {});
}

function ticketPromedioIngenuo(lista) {
    let total = 0;
    let contador = 0;
    for (const venta of lista) {
        total += venta.cantidad * venta.precio;
        contador += 1;
    }
    return total / contador;        // sin proteger el 0/0
}

// ---- Error 1: ciudad duplicada ----
console.log("=== Error 1: grupos duplicados ===");
const conEspacios = [...ventas, { ...ventas[1], id: 99, ciudad: "Bogotá " }];

const clavesIngenuo = Object.keys(totalPorCiudadIngenuo(conEspacios));
console.log("Ingenuo:", clavesIngenuo.length, clavesIngenuo);

const clavesMias = Object.keys(totalPorCiudad(conEspacios));
console.log("Mía:    ", clavesMias.length, clavesMias);

// ---- Error 2: NaN en día sin ventas ----
console.log("\n=== Error 2: NaN con día sin ventas ===");
const diaSinVentas = ventas.filter(venta => venta.fecha === "2026-09-07");
console.log("Entrada (largo):", diaSinVentas.length);
console.log("0 / 0 =", 0 / 0);
console.log("Ingenuo:", ticketPromedioIngenuo(diaSinVentas));
console.log("Mía:    ", ticketPromedio(diaSinVentas));