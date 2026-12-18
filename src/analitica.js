// ==================================================================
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

    // Este if final es porque si el arreglo esta vacio validas queda en 0 entonces total/validas quedaría en 0/0 es decir, daría NaN.
    // El minireto dice que no se puede NaN con arreglo vacío, entonces preguntamos con el if antes de dividir
    if (validas === 0) {                  // este seria un caso border en caso de que haya un areglo vacio 
        return 0;                       // Evita dividir entre 0
    }
    return total / validas;
}

// ventasPorCiudad

function ventasPorCiudad(ventas, ciudad) {
    let total = 0;
    const buscada = ciudad.trim().toLowerCase();
    for (const venta of ventas) {
        // .trim() quita espacios sobrantes y .toLowerCase() pasa a minúscula
        if (venta.ciudad.trim().toLowerCase() === buscada) {
            total += valorVenta(venta);
        }
    }
    return total;
}

// ================================================================================
// MINIRETO 3: versiones con métodos de arreglo, agrupaciones y rankings
// =================================================================================

// Normaliza una ciudad: quita espacios, pasa a minúscula y capitaliza la primera letra con trim().toLowerCase()
// "medellín" -> "Medellín", "Bogotá " -> "Bogotá"
// arreglo.reduce((acc, elemento) => nuevoAcc, valorInicial) significa lo siguiente:
// acc es el acumulador es decir, es lo mismo que la variable let total = 0 de los ciclos del minireto 2
// elementos es la enta actual, la misma que se uso en el for.. of
// lo que devuelve la flecha pasa a ser el acumulador de la siguiente vuelta
// valorInicial es con lo que arranca el acc (el 0 o el {})



// Esta función es auxiliar, es para dejar el nombre en un formato único, normalizamos los datos.
//.charAt(0).toUpperCase() toma la primera letra y la pone en mayúscula
//slice(1) toma el resto del texto desde la posición 1. así los registros quedan con la misma clave, ejemplo Medellín
function normalizarCiudad(ciudad) {
    const limpia = ciudad.trim().toLowerCase();
    return limpia.charAt(0).toUpperCase() + limpia.slice(1);
}


// reduce SIEMPRE con valor inicial (0): sin él, un arreglo vacío lanzaría error
function totalVendidoM(ventas) {
    return ventas.reduce((acc, venta) => acc + valorVenta(venta), 0);
}

// Esta función es igual a la anterior pero en este caso suma venta.cantidad en vez del valor:
// 0 + 2 + 1 + 1 + 1 + 3 + 2 + 1 + 0 + 2 + 4 + 1 + 3 = 21
function unidadesVendidasM(ventas) {
    return ventas.reduce((acc, venta) => acc + venta.cantidad, 0);
}


// filter (qué filtro) -> map (qué transformo) -> reduce (qué acumulo)
// Aquí el filtro se queda con las ventas cuya ciudad normalizada coincide, y luego con el map devuelve un arreglo nuevo
// el reduce, recuerda que acumula, entonces va sumando los valores de venta1, venta2, etc.
function ventasPorCiudadM(ventas, ciudad) {
    const buscada = ciudad.trim().toLowerCase();
    return ventas
        .filter(venta => venta.ciudad.trim().toLowerCase() === buscada)
        .map(venta => valorVenta(venta))
        .reduce((acc, valor) => acc + valor, 0);
}


// Objeto como diccionario: la clave es la ciudad normalizada, el valor es el total
// En este caso el acumulador no es un n[umero sino un objeto{} usado como diccionario, clave= ciudad, valor= dinero
// Si no se hubiese normalizado por ciudad habría quedado una quinta clave 'medellín' con 135.000
function totalPorCiudad(ventas) {
    return ventas.reduce((acc, venta) => {
        const ciudad = normalizarCiudad(venta.ciudad);
        acc[ciudad] = (acc[ciudad] || 0) + valorVenta(venta);
        return acc;
    }, {});
}

// Diccionario: la clave es el producto, el valor son las unidades acumuladas y se suma la cantidad
function unidadesPorProducto(ventas) {
    return ventas.reduce((acc, venta) => {
        const producto = venta.producto.trim();
        acc[producto] = (acc[producto] || 0) + venta.cantidad;
        return acc;
    }, {});
}

// Agrupa dinero por producto, convierte el diccionario en arreglo, ordena y recorta
function topProductosPorValor(ventas, k) {
    const valorPorProducto = ventas.reduce((acc, venta) => {
        const producto = venta.producto.trim();
        acc[producto] = (acc[producto] || 0) + valorVenta(venta);
        return acc;
    }, {});

    return Object.entries(valorPorProducto)               // arreglo NUEVO de [producto, valor]
        .map(([producto, valor]) => ({ producto, valor }))
        .sort((a, b) => b.valor - a.valor)                // mayor a menor
        .slice(0, k);                                     // los k primeros
}


// ==================================================================
// MINIRETO 4: resumen de un día
// ==================================================================

// Función pura: no modifica ventas, devuelve un objeto nuevo.
// Con un día sin ventas devuelve ceros y mayor = null (nunca NaN ni error).
function ventasDelDia(ventas, fecha) {
    const buscada = fecha.trim();
    const delDia = ventas.filter(venta => venta.fecha === buscada);
    return {
        fecha: buscada,
        ventas: delDia.length,
        unidades: unidadesVendidas(delDia),
        total: totalVendido(delDia),
        ticketPromedio: ticketPromedio(delDia),   // ya devuelve 0 si no hay válidas
        mayor: ventaMayor(delDia)                 // null si no hay ventas
    };
}

// ================================================================================================================================
// MINIRETO 5: versiones instrumentadas (cuentan operaciones) "contador" es un objeto { operaciones: 0 }. Se pasa por REFERENCIA:
// la función modifica el mismo objeto que recibió, así quien llama puede leer el resultado después.
// ================================================================================================================================

// Visita cada venta una vez: 1 operación por vuelta
function totalVendidoOps(ventas, contador) {
    let total = 0;
    for (const venta of ventas) {
        contador.operaciones += 1;            // visita
        total += valorVenta(venta);
    }
    return total;
}

// Por vuelta: 1 visita + 1 comparación
// (mayor === null en la primera vuelta, valor contra valor en las demás)
function ventaMayorOps(ventas, contador) {
    let mayor = null;
    for (const venta of ventas) {
        contador.operaciones += 1;            // visita
        contador.operaciones += 1;            // comparación
        if (mayor === null || valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }
    return mayor;
}

// Por vuelta: 1 visita + 1 consulta al diccionario (acc[ciudad] || 0)
function totalPorCiudadOps(ventas, contador) {
    const acc = {};
    for (const venta of ventas) {
        contador.operaciones += 1;            // visita
        const ciudad = normalizarCiudad(venta.ciudad);
        contador.operaciones += 1;            // consulta al diccionario
        acc[ciudad] = (acc[ciudad] || 0) + valorVenta(venta);
    }
    return acc;
}

// Función de complejidad constante: no importa cuántas ventas haya
function primeraVenta(ventas, contador) {
    contador.operaciones += 1;                // un solo acceso por índice
    return ventas.length > 0 ? ventas[0] : null;
}

// ==================================================================
// MINIRETO 6: función del compañero (ciclos anidados), se conserva SIN cambios
// para poder medirla y diagnosticarla.
// Se extrajo la función del código completo que incluía CSS y HTML
// ==================================================================
function clientesRecurrentes(ventas) {
    const recurrentes = [];
    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }
    return recurrentes;
}


// ==================================================================
// MINIRETO 7: complejidad espacial (cadena de métodos vs. una pasada)
// ==================================================================

// Cadena: map -> filter -> map -> reduce
// Recorridos: map(n) + filter(n) + map(m) + reduce(m), con m = ventas de la ciudad
// Arreglos nuevos: 3 (map 1, filter, map 2); el reduce devuelve un número
function totalCiudadCadena(ventas, ciudad) {
    const buscada = normalizarCiudad(ciudad);
    return ventas
        .map(venta => ({ ...venta, ciudad: normalizarCiudad(venta.ciudad) })) // arreglo 1 (n copias de objetos)
        .filter(venta => venta.ciudad === buscada)                            // arreglo 2
        .map(venta => valorVenta(venta))                                      // arreglo 3
        .reduce((acc, valor) => acc + valor, 0);
}

// Una pasada: un solo ciclo, solo un número como memoria extra
function totalCiudadUnaPasada(ventas, ciudad) {
    const buscada = normalizarCiudad(ciudad);
    let total = 0;
    for (const venta of ventas) {
        if (normalizarCiudad(venta.ciudad) === buscada) {
            total += valorVenta(venta);
        }
    }
    return total;
}

// ==================================================================
// MINIRETO 9: optimización de clientesRecurrentes
// Idea del plan del Minireto 8: en vez de comparar cada venta con todas
// las demás, se recorre UNA sola vez y se guarda lo que ya se vio en una
// estructura donde buscar cuesta tiempo constante (Set o Map).
// ==================================================================

// Versión con dos Set:
// - vistos: clientes que ya aparecieron al menos una vez
// - recurrentes: clientes que aparecieron por segunda vez (o más)
// has y add cuestan O(1), así que la función es O(n) en tiempo.
// Memoria: O(k), k = clientes distintos (cada cliente se guarda una vez).
// Un Set no admite repetidos, por eso no hace falta el includes del original.
// Arreglo vacío -> []
function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();
    for (const venta of ventas) {
        if (vistos.has(venta.cliente)) {        // ¿ya lo había visto? -> es recurrente
            recurrentes.add(venta.cliente);
        } else {
            vistos.add(venta.cliente);          // primera vez que aparece
        }
    }
    return [...recurrentes];                     // Set -> arreglo (con el operador de propagación)
}

// Versión con Map: guarda CUÁNTAS compras hizo cada cliente.
// Clave = código del cliente, valor = número de compras.
// get, set y has cuestan O(1): una sola pasada -> O(n). Memoria O(k).
// Arreglo vacío -> Map vacío
function comprasPorCliente(ventas) {
    const compras = new Map();
    for (const venta of ventas) {
        const actual = compras.has(venta.cliente) ? compras.get(venta.cliente) : 0;
        compras.set(venta.cliente, actual + 1);
    }
    return compras;
}

// Recurrentes a partir del Map: los que tienen 2 compras o más.
// Recorre el Map (k entradas, k <= n), así que sigue siendo O(n).
// Arreglo vacío -> []
function clientesRecurrentesMap(ventas) {
    const recurrentes = [];
    for (const [cliente, cantidad] of comprasPorCliente(ventas)) {
        if (cantidad >= 2) {
            recurrentes.push(cliente);
        }
    }
    return recurrentes;
}

// ==================================================================
// MINIRETO 10: campaña de fin de año
// Map como diccionario de complementos y de frecuencias.
// m = productos del catálogo, n = ventas.
// ==================================================================

// Fuerza bruta: prueba TODOS los pares (i, j) con j > i, así no se repite
// un par ni se usa el mismo producto dos veces.
// Pares probados: m(m-1)/2 -> O(m²) en tiempo, O(1) en memoria.
// Sin combinación o catálogo vacío -> null
function comboRegaloFuerzaBruta(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (catalogo[i].precio + catalogo[j].precio === valor) {
                return [catalogo[i], catalogo[j]];
            }
        }
    }
    return null;
}

// Versión optimizada: patrón de búsqueda del complemento.
// vistos: Map de precio -> producto de los que ya pasaron.
// Para cada producto se pregunta si ya apareció su complemento (valor - precio).
// Se pregunta ANTES de guardar el producto actual, así nunca se empareja
// consigo mismo (por ejemplo 84.000 no da Huila 500 g + Huila 500 g).
// Un solo recorrido y has/get/set en O(1) -> O(m) en tiempo, O(m) en memoria.
// Sin combinación o catálogo vacío -> null
function comboRegalo(catalogo, valor) {
    const vistos = new Map();
    for (const item of catalogo) {
        const complemento = valor - item.precio;
        if (vistos.has(complemento)) {
            return [vistos.get(complemento), item];   // el que ya estaba + el actual
        }
        vistos.set(item.precio, item);
    }
    return null;
}

// Producto estrella de cada ciudad: patrón de conteo de frecuencias.
// porCiudad: Map de ciudad -> (Map de producto -> veces que aparece).
// Se cuenta cada REGISTRO de venta (apariciones), no las unidades.
// Regla de desempate: si dos productos tienen las mismas apariciones, gana el
// que apareció PRIMERO en las ventas de esa ciudad (el Map conserva el orden
// en que se agregan las claves y solo se reemplaza con ">", no con ">=").
// Tiempo: un recorrido de las ventas (n) + uno de los conteos (como mucho n) -> O(n).
// Memoria: O(c·p), c = ciudades y p = productos distintos.
// Arreglo vacío -> {}
function productoEstrellaPorCiudad(ventas) {
    const porCiudad = new Map();
    for (const venta of ventas) {
        const ciudad = normalizarCiudad(venta.ciudad);          // "medellín" cuenta como Medellín
        if (!porCiudad.has(ciudad)) {
            porCiudad.set(ciudad, new Map());
        }
        const conteo = porCiudad.get(ciudad);
        conteo.set(venta.producto, (conteo.get(venta.producto) || 0) + 1);
    }

    const estrellas = {};
    for (const [ciudad, conteo] of porCiudad) {
        let estrella = null;
        for (const [producto, veces] of conteo) {
            if (estrella === null || veces > estrella.veces) {  // ">" para respetar el desempate
                estrella = { producto, veces };
            }
        }
        estrellas[ciudad] = estrella;
    }
    return estrellas;
}

// Primer cliente que compró una sola vez, en el orden de las ventas.
// Recorrido 1: cuenta las compras de cada cliente (reutiliza comprasPorCliente del Minireto 9).
// Recorrido 2: recorre las ventas EN ORDEN y devuelve el primero con 1 compra.
// Dos recorridos de n -> O(2n) = O(n) en tiempo; O(k) en memoria (k = clientes distintos).
// Arreglo vacío o todos repiten -> null
function primerClienteUnico(ventas) {
    const compras = comprasPorCliente(ventas);
    for (const venta of ventas) {
        if (compras.get(venta.cliente) === 1) {
            return venta.cliente;
        }
    }
    return null;
}

// ==================================================================
// MINIRETO 11: ventana deslizante y dos punteros
// d = número de días, k = tamaño de la ventana, m = productos del catálogo.
// Resultado de las semanas: { total, inicio }, donde inicio es el NÚMERO
// de día (1 = primer día), no la posición del arreglo (que empieza en 0).
// ==================================================================

// Fuerza bruta: para cada día de inicio posible suma sus k días DESDE CERO.
// Hay d - k + 1 ventanas y cada una suma k días -> O(d·k) en tiempo, O(1) en memoria.
// Si k es mayor que los días (o k <= 0) no hay ninguna semana -> null
// Empate: se queda con la primera semana (">" y no ">=").
function mejorSemanaBruta(dias, k) {
    if (k <= 0 || k > dias.length) return null;
    let mejor = null;
    for (let i = 0; i + k <= dias.length; i++) {
        let total = 0;
        for (let j = i; j < i + k; j++) {      // vuelve a sumar los k días
            total += dias[j];
        }
        if (mejor === null || total > mejor.total) {
            mejor = { total, inicio: i + 1 };
        }
    }
    return mejor;
}

// Ventana deslizante de tamaño fijo:
// 1. Suma la primera ventana (días 0 a k-1) una sola vez.
// 2. Para mover la ventana un día: suma el día que ENTRA y resta el que SALE.
// Cada día entra una vez y sale una vez -> O(d) en tiempo, O(1) en memoria.
// Mismos casos borde y misma regla de empate que la fuerza bruta.
function mejorSemana(dias, k) {
    if (k <= 0 || k > dias.length) return null;
    let ventana = 0;
    for (let i = 0; i < k; i++) {               // primera ventana
        ventana += dias[i];
    }
    let mejor = { total: ventana, inicio: 1 };
    for (let i = k; i < dias.length; i++) {
        ventana += dias[i] - dias[i - k];       // entra dias[i], sale dias[i - k]
        if (ventana > mejor.total) {
            mejor = { total: ventana, inicio: i - k + 2 };   // la ventana empieza en la posición i - k + 1
        }
    }
    return mejor;
}

// Dos punteros: los dos productos cuya suma es la MAYOR posible sin superar
// el presupuesto. "precios" es el catálogo: objetos { producto, precio }.
// 1. Ordena una COPIA de menor a mayor precio ([...precios], así no se toca el catálogo).
// 2. izq empieza en el más barato y der en el más caro.
//    - Si la suma se pasa del presupuesto, el caro no sirve con ningún otro
//      más barato que el actual -> der-- (se baja la suma).
//    - Si la suma cabe, se guarda si es la mejor y se intenta subirla -> izq++.
//    - Si la suma es exactamente el presupuesto, no se puede mejorar: termina.
// Ordenar cuesta O(m log m) y los punteros O(m) -> total O(m log m). Memoria O(m) por la copia.
// Sin ningún par que quepa (o menos de 2 productos) -> null
function parMasCercano(precios, presupuesto) {
    const ordenados = [...precios].sort((a, b) => a.precio - b.precio);   // sort numérico
    let izq = 0;
    let der = ordenados.length - 1;
    let mejor = null;
    while (izq < der) {
        const suma = ordenados[izq].precio + ordenados[der].precio;
        if (suma > presupuesto) {
            der--;
        } else {
            if (mejor === null || suma > mejor.suma) {
                mejor = { productos: [ordenados[izq], ordenados[der]], suma };
            }
            if (suma === presupuesto) break;
            izq++;
        }
    }
    return mejor;
}

module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    normalizarCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    totalVendidoOps,
    ventaMayorOps,
    totalPorCiudadOps,
    primeraVenta,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    clientesRecurrentesSet,     // Minireto 9
    comprasPorCliente,          // Minireto 9
    clientesRecurrentesMap,     // Minireto 9
    comboRegaloFuerzaBruta,     // Minireto 10
    comboRegalo,                // Minireto 10
    productoEstrellaPorCiudad,  // Minireto 10
    primerClienteUnico,         // Minireto 10
    mejorSemanaBruta,           // Minireto 11
    mejorSemana,                // Minireto 11
    parMasCercano               // Minireto 11
};