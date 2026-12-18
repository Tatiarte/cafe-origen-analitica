// generador.js: produce historiales de ventas con la estructura del Día 1
// Mini Reto 5 generador de datos y contador de operaciones

const PRODUCTOS = [
    { nombre: "Origen Huila 500 g", precio: 42000 },
    { nombre: "Origen Nariño 250 g", precio: 26000 },
    { nombre: "Origen Sierra 500 g", precio: 45000 },
    { nombre: "Prensa francesa", precio: 95000 },
    { nombre: "Molino manual", precio: 120000 }
];

const CIUDADES = ["Medellín", "Bogotá", "Cali", "Pereira"];

// Entero al azar entre min y max, ambos incluidos
function enteroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generarVentas(n) {
    const ventas = [];
    const maxClientes = Math.max(1, Math.floor(n / 3));   // entre 1 y n/3 clientes distintos

    for (let i = 1; i <= n; i++) {
        const producto = PRODUCTOS[enteroAleatorio(0, PRODUCTOS.length - 1)];
        const dia = String(enteroAleatorio(1, 30)).padStart(2, "0");

        ventas.push({
            id: i,
            fecha: `2026-09-${dia}`,
            cliente: "C" + String(enteroAleatorio(1, maxClientes)).padStart(2, "0"),
            producto: producto.nombre,
            ciudad: CIUDADES[enteroAleatorio(0, CIUDADES.length - 1)],
            cantidad: enteroAleatorio(1, 5),
            precio: producto.precio          // el precio es unitario y fijo por producto
        });
    }
    return ventas;
}

// Minireto 11: genera n totales diarios al azar (en miles de pesos),
// en el mismo rango que los de septiembre (entre 200 y 800)
function generarDias(n) {
    const dias = [];
    for (let i = 0; i < n; i++) {
        dias.push(enteroAleatorio(200, 800));
    }
    return dias;
}

module.exports = { generarVentas, generarDias };