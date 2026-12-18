// ventanas.js: Mini Reto 11, pruebas de ventana deslizante y dos punteros
// 1. mejorSemana vs. mejorSemanaBruta con septiembre y con 100.000 días al azar (resultado y tiempo)
// 2. parMasCercano con presupuestos de 100.000, 140.000 y 40.000 (este último sin solución)

const ventasDiarias = require("./ventasDiarias");
const catalogo = require("./catalogo");
const { generarDias } = require("./generador");
const { mejorSemanaBruta, mejorSemana, parMasCercano } = require("./analitica");

function iguales(a, b) {
    return JSON.stringify(a) === JSON.stringify(b);
}

// ---- 1. Mejor semana ----
console.log("--- Mejor semana de septiembre (k = 7) ---");
const bruta = mejorSemanaBruta(ventasDiarias, 7);
const deslizante = mejorSemana(ventasDiarias, 7);
console.log("Fuerza bruta:", bruta);
console.log("Deslizante:  ", deslizante);
console.log(`-> ${iguales(bruta, deslizante) ? "OK" : "DIFERENTE"}: del ${deslizante.inicio} al ` +
    `${deslizante.inicio + 6} de septiembre, $${(deslizante.total * 1000).toLocaleString("es-CO")}`);

console.log("\nCasos borde:");
console.log("k = 31 (más que los días):", mejorSemana(ventasDiarias, 31), "|", mejorSemanaBruta(ventasDiarias, 31));
console.log("k = 30 (todo el mes):", mejorSemana(ventasDiarias, 30));
console.log("Sin días:", mejorSemana([], 7));

// Mide una función con console.time y devuelve resultado y ms
function medir(etiqueta, funcion) {
    console.time(etiqueta);
    const inicio = performance.now();
    const resultado = funcion();
    const ms = performance.now() - inicio;
    console.timeEnd(etiqueta);
    return { resultado, ms: Number(ms.toFixed(2)) };
}

console.log("\n--- 100.000 días generados al azar ---");
const dias = generarDias(100000);
mejorSemanaBruta(dias.slice(0, 1000), 7);    // calentamiento
mejorSemana(dias.slice(0, 1000), 7);

const tabla = [];
for (const k of [7, 30, 1000]) {
    const b = medir(`bruta k=${k}`, () => mejorSemanaBruta(dias, k));
    const d = medir(`deslizante k=${k}`, () => mejorSemana(dias, k));
    tabla.push({
        k,
        "bruta (ms)": b.ms,
        "deslizante (ms)": d.ms,
        "mismo resultado": iguales(b.resultado, d.resultado) ? "OK" : "DIFERENTE"
    });
}
console.table(tabla);

// ---- 2. Par más cercano ----
// Verificación: fuerza bruta con todos los pares, solo para comprobar el resultado
function mejorSumaTodosLosPares(precios, presupuesto) {
    let mejor = null;
    for (let i = 0; i < precios.length; i++) {
        for (let j = i + 1; j < precios.length; j++) {
            const suma = precios[i].precio + precios[j].precio;
            if (suma <= presupuesto && (mejor === null || suma > mejor)) mejor = suma;
        }
    }
    return mejor;
}

console.log("\n--- parMasCercano ---");
for (const presupuesto of [100000, 140000, 40000]) {
    const par = parMasCercano(catalogo, presupuesto);
    const esperado = mejorSumaTodosLosPares(catalogo, presupuesto);
    const texto = par === null
        ? "null (sin solución)"
        : `${par.productos[0].producto} + ${par.productos[1].producto} = $${par.suma.toLocaleString("es-CO")}`;
    const correcto = par === null ? esperado === null : par.suma === esperado && par.suma <= presupuesto;
    console.log(`$${presupuesto.toLocaleString("es-CO")}: ${texto} -> ${correcto ? "OK" : "REVISAR"}`);
}
console.log("Catálogo sin modificar:", catalogo[0].producto === "Origen Nariño 250 g" ? "OK" : "SE MODIFICÓ");
