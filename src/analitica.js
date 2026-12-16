// ==================================================================
// Este archivo se crea para cumplir el minireto 1 de la semana 1
// analitica.js: funciones de análisis del minireto 2
// ==================================================================

// -------------------------------------------------------------
// crea una function de valorVentas
// Devuelve cantidad x precio de UNA venta
// Es la function base, quiere decir que las demás la utilizan
// -------------------------------------------------------------

function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

// ------------------------------------------------------------------------------------------------
// Function del totalVendido del arreglo ventas
// El patrón acumulador es varible neutra + ciclo + return - se usa en los for
// Observa que usamos let y no const en el inicializador porque total cambiará en cada vuelta.
// En cambio venta es una variable const porque en cada iteración es una variable nueva.
// un arreglo vacio --> 0
// -------------------------------------------------------------------------------------------------

function totalVendido(ventas) {
    let total = 0;                      // 1. el acumulador inicia en 0
    for (const venta of ventas) {       // 2. recorre cada venta
        total += valorVenta(venta);     // 3. suma su valor al acumulador
    }
    return total;                       // 4. devuelve el resultado
}

// -----------------------------------------------------
// Unidades vendidas
// Patrón ACUMULADOR sobre la propiedad cantidad.
// Arreglo vacío -> 0
// -----------------------------------------------------

function unidadesVendidas(ventas) {
    let unidades = 0;                   // El acumulador inicia en 0
    for (const venta of ventas) {        // recorre cada venta
        unidades += venta.cantidad;     // suma la propiedad, aquí no hay párentesis
    }
    return unidades;
}

// --------------------------------------------------------------------------------------------------------------------------------
// ventaMayor. En este caso utilizo un condicional a diferencia del ejercicio anterior aquí no me piden que sume sino que compara 
// por eso debe iniciar en null y no en 0 porque lo que quiero es que el ciclo me devuelva un registro no un número. 
// En el if, mayor === null va primero: con la primera venta es verdadero y JS no evalúa la segunda parte (que fallaría con null).
// Arreglo vacío -> null
// --------------------------------------------------------------------------------------------------------------------------------.

function ventaMayor(ventas) {
    let mayor = null;
    for (const venta of ventas) {
        if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }
    return mayor;
}

// ticketPromedio. Aquí el contador va dentro del if y no dentro del for, porque si contara todas las ventas la 8 (cuya cantidad es 0) entraría
// al promedio y lo bajaría y como solo cuentan las válidas, el resultado correcto es 985.000 / 11 ≈ 89.545,45

function ticketPromedio(ventas) {
    let total = 0;                      // dinero acumulado
    let validas = 0;                  // contador de ventas con cantidad > 0
    for (const venta of ventas) {         // Recorre cada venta
        if (venta.cantidad > 0) {            // la condición de solo contar las válidas
            total += valorVenta(venta);     // acumula el dinero
            validas += 1;                   // cuenta la venta

        }
    }

    // Este if final es porque si el arreglo esta vacio validas queda en 0 entonces totsl/validas quedaría en 0/0 es decir, daría NaN.
    // El minireto dice que no se puede NaN con arreglo vacío, entonces preguntamos con el if antes de dividir
    if(validas === 0){                  // este seria un caso border en caso de que haya un areglo vacio 
        return 0;                       // Evita dividir entre 0
    }
    return total / validas;
}

// ventasPorCiudad

function ventasPorCiudad(ventas, ciudad){
    let total = 0;
    const buscada = ciudad.trim().toLowerCase();
    for(const venta of ventas){

    // venta.ciudad busca por ejemplo "medellín ", .trim() quita los espacios sobrantes: "medellín", luego .toLowerCase() lo pasa a minuscula.
        if(venta.ciudad.trim().toLowerCase() === buscada){
        total += valorVenta(venta)
    }
}
return total;
}

module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad
};