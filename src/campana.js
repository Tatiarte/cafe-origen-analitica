// campana.js: Mini Reto 10, pruebas de la campaña de fin de año
// 1. comboRegalo (fuerza bruta y optimizada) con 87.000, 61.000 y valores sin combinación
// 2. productoEstrellaPorCiudad con los datos del Día 1
// 3. primerClienteUnico con los datos del Día 1 (debe dar C04) y casos borde

const ventas = require("./datos");
const catalogo = require("./catalogo");
const {
    comboRegaloFuerzaBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico
} = require("./analitica");

// Muestra el resultado de comboRegalo de forma legible
function mostrarCombo(combo) {
    if (combo === null) return "null (sin combinación)";
    return `${combo[0].producto} ($${combo[0].precio.toLocaleString("es-CO")}) + ` +
        `${combo[1].producto} ($${combo[1].precio.toLocaleString("es-CO")})`;
}

// ---- 1. comboRegalo ----
console.log("--- comboRegalo ---");
const PRUEBAS = [
    { valor: 87000, nota: "tarjeta regalo" },
    { valor: 61000, nota: "otro valor con combinación" },
    { valor: 50000, nota: "sin combinación posible" },
    { valor: 84000, nota: "sería Huila 500 g dos veces: no se permite" }
];
for (const { valor, nota } of PRUEBAS) {
    const bruta = mostrarCombo(comboRegaloFuerzaBruta(catalogo, valor));
    const optimizada = mostrarCombo(comboRegalo(catalogo, valor));
    console.log(`${valor.toLocaleString("es-CO")} (${nota})`);
    console.log(`  fuerza bruta: ${bruta}`);
    console.log(`  optimizada:   ${optimizada}`);
    console.log(`  -> ${bruta === optimizada ? "OK" : "DIFERENTE"}`);
}
console.log("Catálogo vacío:", comboRegalo([], 87000));

// ---- 2. productoEstrellaPorCiudad ----
console.log("\n--- productoEstrellaPorCiudad (Día 1) ---");
console.table(productoEstrellaPorCiudad(ventas));
console.log("Arreglo vacío:", productoEstrellaPorCiudad([]));

// ---- 3. primerClienteUnico ----
console.log("\n--- primerClienteUnico ---");
const unico = primerClienteUnico(ventas);
console.log("Día 1:", unico, unico === "C04" ? "-> OK" : "-> DIFERENTE (se esperaba C04)");
console.log("Arreglo vacío:", primerClienteUnico([]));
console.log("Todos repiten:", primerClienteUnico([ventas[0], ventas[3]]));  // C01 y C01
