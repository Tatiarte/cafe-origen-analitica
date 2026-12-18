// Café Origen: reporte de ventas y comparación reproducible de las dos versiones.
const ventasDia1 = require('./datos');
const catalogo = require('./catalogo');
const ventasDiarias = require('./ventasDiarias');
const { generarVentas } = require('./generador');
const a = require('./analitica');
const { performance } = require('node:perf_hooks');

const ANCHO = 56;
const separador = '='.repeat(ANCHO);
const moneda = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 });
const pesos = valor => '$ ' + moneda.format(valor);

function totalesDeSeptiembre(ventas) {
    const dias = Array(30).fill(0);
    for (const venta of ventas) {
        const dia = Number(venta.fecha.slice(-2));
        dias[dia - 1] += a.valorVenta(venta);
    }
    return dias;
}

function construirReporte(ventas, { version = '1.0', generadas = false } = {}) {
    const lineas = ['CAFÉ ORIGEN - REPORTE DE VENTAS v' + version];
    const titulo = texto => lineas.push('', separador, texto.toUpperCase(), separador);
    const fila = (etiqueta, valor) => lineas.push(etiqueta.padEnd(34) + String(valor).padStart(22));
    const mayor = venta => venta ? '#' + venta.id + ' (' + pesos(a.valorVenta(venta)) + ')' : 'Sin ventas';

    if (version === '1.0') lineas.push('Fuente: ' + (generadas ? 'ventas generadas' : 'datos del Día 1'));
    titulo('1. Resumen general');
    fila('Registros analizados', ventas.length);
    fila('Total vendido', pesos(a.totalVendido(ventas)));
    fila('Unidades vendidas', a.unidadesVendidas(ventas));
    fila('Ticket promedio', pesos(a.ticketPromedio(ventas)));
    fila('Venta más grande', mayor(a.ventaMayor(ventas)));

    titulo('2. Ventas por ciudad');
    for (const [ciudad, total] of Object.entries(a.totalPorCiudad(ventas)).sort((x, y) => y[1] - x[1])) {
        fila(ciudad, pesos(total));
    }
    titulo('3. Unidades por producto');
    for (const [producto, unidades] of Object.entries(a.unidadesPorProducto(ventas)).sort((x, y) => y[1] - x[1])) {
        fila(producto, unidades);
    }
    titulo('4. Top 3 productos por valor');
    a.topProductosPorValor(ventas, 3).forEach((item, i) => fila((i + 1) + '. ' + item.producto, pesos(item.valor)));
    titulo('5. Resumen por día');
    for (const fecha of ['2026-09-05', '2026-09-07']) {
        const dia = a.ventasDelDia(ventas, fecha);
        lineas.push('', 'Día ' + fecha);
        if (!dia.ventas) lineas.push('  (Sin ventas registradas este día)');
        fila('  Ventas registradas', dia.ventas);
        fila('  Unidades', dia.unidades);
        fila('  Total vendido', pesos(dia.total));
        fila('  Ticket promedio', pesos(dia.ticketPromedio));
        fila('  Venta más grande', mayor(dia.mayor));
    }

    if (version === '1.0') {
        titulo('6. Clientes recurrentes');
        const recurrentes = a.clientesRecurrentesMap(ventas);
        fila('Clientes con dos compras o más', recurrentes.length);
        if (recurrentes.length) fila('Primeros 10', recurrentes.slice(0, 10).join(', '));

        titulo('7. Producto estrella por ciudad');
        const estrellas = Object.entries(a.productoEstrellaPorCiudad(ventas));
        for (const [ciudad, item] of estrellas) fila(ciudad, item.producto + ' (' + item.veces + ' ventas)');
        if (!estrellas.length) lineas.push('Sin ventas');

        titulo('8. Combo de regalo sugerido');
        const combo = a.comboRegalo(catalogo, 87000);
        fila('Presupuesto', pesos(87000));
        lineas.push(combo ? combo.map(item => item.producto).join(' + ') : 'No hay un par exacto');

        titulo('9. Cliente para cupón');
        fila('Primera compra sin repetición', a.primerClienteUnico(ventas) ?? 'Ninguno');

        titulo('10. Mejor semana de septiembre');
        // El arreglo histórico del Minireto 11 está en miles de pesos.
        const dias = generadas ? totalesDeSeptiembre(ventas) : ventasDiarias.map(total => total * 1000);
        const semana = a.mejorSemana(dias, 7);
        fila('Fuente', generadas ? 'Totales de la simulación' : 'Serie diaria del Minireto 11');
        if (semana && semana.total > 0) {
            fila('Días de septiembre', semana.inicio + ' a ' + (semana.inicio + 6));
            fila('Total de siete días', pesos(semana.total));
        } else lineas.push('Sin ventas en el periodo');
    }
    return [...lineas, '', separador, 'Fin del reporte'].join('\n');
}

function mediana(tiempos) {
    return [...tiempos].sort((x, y) => x - y)[Math.floor(tiempos.length / 2)];
}

function comparar() {
    for (const n of [10000, 100000]) {
        const ventas = generarVentas(n);
        const versiones = ['0.1', '1.0'];
        const tiempos = { '0.1': [], '1.0': [] };
        for (const version of versiones) construirReporte(ventas, { version, generadas: true });
        for (let i = 0; i < 7; i++) {
            for (const version of i % 2 ? [...versiones].reverse() : versiones) {
                const inicio = performance.now();
                construirReporte(ventas, { version, generadas: true });
                tiempos[version].push(performance.now() - inicio);
            }
        }
        console.log(n + ' ventas | v0.1: ' + mediana(tiempos['0.1']).toFixed(2) +
            ' ms | v1.0: ' + mediana(tiempos['1.0']).toFixed(2) + ' ms');
    }
}

function ejecutar(argumentos) {
    if (argumentos.length === 1 && argumentos[0] === '--comparar') return comparar();
    if (!argumentos.length) return console.log(construirReporte(ventasDia1));
    const n = Number(argumentos[0]);
    if (argumentos.length !== 1 || !/^\d+$/.test(argumentos[0]) || !Number.isSafeInteger(n) || n < 1 || n > 1000000) {
        console.error('Uso: node src/reporte.js [1–1000000 | --comparar]');
        process.exitCode = 1;
        return;
    }
    console.log(construirReporte(generarVentas(n), { generadas: true }));
}

if (require.main === module) ejecutar(process.argv.slice(2));
module.exports = { construirReporte };
