# Café Origen · Analítica de ventas v1.0

Café Origen reúne en un reporte de consola lo que necesita una tienda para revisar sus ventas: cuánto vendió, qué productos se movieron y a qué clientes podría invitar a volver. No requiere instalar dependencias.

## Cómo ejecutarlo

Abre una terminal en la carpeta del proyecto. Necesitas Node.js LTS.

~~~sh
node src/reporte.js          # usa los registros del Día 1 del curso
node src/reporte.js 100000   # simula 100.000 ventas
node src/reporte.js --comparar
node src/pruebas.js
node src/verificar.js
~~~

El número de ventas debe ser un entero entre 1 y 1.000.000. Las ventas generadas sirven para probar volumen, no son ventas reales. En modo Día 1, la mejor semana usa la serie completa del Minireto 11 y el reporte indica esa fuente por separado.

## Qué preguntas responde

1. ¿Cuánto vendimos, cuántas unidades salieron y cuál fue la venta más grande?
2. ¿Cuánto se vendió en cada ciudad y cuántas unidades de cada producto?
3. ¿Cuáles son los tres productos que más dinero generaron?
4. ¿Cómo le fue a un día con ventas y a uno sin registros?
5. ¿Qué clientes vuelven, qué producto aparece más por ciudad y quién podría recibir un cupón?
6. ¿Qué dos productos completan un regalo de $87.000 y cuáles fueron los siete días consecutivos con más ventas?

## Estructura del proyecto

- **src/reporte.js**: entrada de la v1.0 y comparación de tiempos.
- **src/analitica.js**: funciones de ventas, clientes, campaña y semanas.
- **src/datos.js**, **src/catalogo.js** y **src/ventasDiarias.js**: insumos de los minirretos.
- **src/generador.js**: ventas y totales diarios de prueba.
- **src/pruebas.js** y **src/verificar.js**: pruebas y comparación de resultados.
- **src/campana.js**, **src/recurrentes.js** y **src/ventanas.js**: demostraciones puntuales de los retos 9 a 11.
- **src/explorar.js**, **src/medir.js**, **src/depuracion.js**, **src/tiempos.js** y **src/rendimiento.js**: exploración, depuración y medición.
- **src/learning.js**: ejercicios de práctica, no hace parte del reporte.
- **RENDIMIENTO.md** y **bitacora.md**: mediciones y decisiones de los 12 minirretos.
