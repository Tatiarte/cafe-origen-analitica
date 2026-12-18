# Café Origen - Analítica de ventas

## ¿Qué es?

Motor de análisis de ventas de Café Origen. Lee un historial de ventas, calcula indicadores de negocio y los muestra en un reporte por consola, sin necesidad de abrir el código. Versión actual: **v0.2**. El rendimiento del motor está documentado en [RENDIMIENTO.md](RENDIMIENTO.md).

## Cómo ejecutarlo

Requisitos: Node.js (versión LTS).

```bash
node src/reporte.js     # reporte de negocio completo
node src/explorar.js    # exploración de los datos
node src/pruebas.js     # pruebas de las funciones con ciclos
node src/verificar.js   # verifica que ciclo y métodos den el mismo resultado
node src/depuracion.js  # COMPLEMENTARIO: reproduce los errores reportados
node src/medir.js       # mide cuántas operaciones hace cada función (Big O)
node src/tiempos.js     # COMPLEMENTARIO: mide el tiempo real de clientesRecurrentes
node src/rendimiento.js # COMPLEMENTARIO: mide el tiempo de cada función con n = 10.000
node src/recurrentes.js # verifica y mide las 3 versiones de clientes recurrentes (original, Set y Map)
node src/campana.js     # campaña de fin de año: combo regalo, producto estrella y primer cliente único
node src/ventanas.js    # mejor semana (ventana deslizante) y par más cercano al presupuesto (dos punteros)
```
> **Nota:** `src/depuracion.js`, `src/tiempos.js` y `src/rendimiento.js` no son entregables
> exigidos por los minirretos. Son archivos complementarios que se agregaron
> por decisión propia para mantener el proyecto ordenado:
> - `depuracion.js` (Minireto 4): reproduce los dos errores reportados
>   (ciudad duplicada y NaN en un día sin ventas) con versiones defectuosas
>   de ejemplo.
> - `tiempos.js` (Minireto 6): verifica `clientesRecurrentes` y mide su
>   tiempo real con distintos tamaños, separado de `analitica.js`.
> - `rendimiento.js` (Minireto 8): mide el tiempo de cada función del motor
>   con 10.000 ventas para llenar `RENDIMIENTO.md` con evidencia.
>
> `src/learning.js` tampoco es un entregable: son ejercicios de práctica de
> JavaScript.

## Preguntas que responde

- ¿Cuánto se vendió en total y cuántas unidades salieron?
- ¿Cuál fue la venta más grande?
- ¿Cuánto gasta en promedio un cliente por compra (ticket promedio)?
- ¿Cuánto se vendió en cada ciudad?
- ¿Cuántas unidades se vendieron de cada producto?
- ¿Cuáles son los 3 productos que más dinero generaron?
- ¿Cómo le fue a un día específico? (y qué muestra un día sin ventas)
- ¿Cómo crece el trabajo de cada función cuando crecen los datos?
- ¿Qué clientes compraron más de una vez, y por qué ese reporte se vuelve lento?
- ¿Cuántas compras hizo cada cliente, y cómo obtener los recurrentes en milisegundos con 100.000 ventas?
- ¿Cuánta memoria extra usa cada función y cuándo conviene un recorrido único frente a una cadena de métodos?
- ¿Qué dos productos distintos suman exactamente el valor de una tarjeta regalo ($87.000)?
- ¿Cuál es el producto estrella (el que más veces aparece) de cada ciudad?
- ¿Cuál fue el primer cliente que compró una sola vez, para enviarle un cupón de regreso?
- ¿Cuál fue la mejor semana de ventas (siete días consecutivos con mayor total) del mes?
- ¿Qué dos productos suman lo más cerca posible del presupuesto de un cliente corporativo, sin superarlo?

## Estructura del proyecto

```
cafe-origen-analitica/
├── src/
│   ├── datos.js
│   ├── catalogo.js
│   ├── ventasDiarias.js
│   ├── analitica.js
│   ├── explorar.js
│   ├── pruebas.js
│   ├── verificar.js
│   ├── depuracion.js   <- complementario (no lo pide el reto)
│   ├── reporte.js
│   ├── generador.js
│   ├── medir.js
│   ├── tiempos.js      <- complementario (no lo pide el reto)
│   ├── rendimiento.js  <- complementario (no lo pide el reto)
│   ├── recurrentes.js
│   ├── campana.js
│   ├── ventanas.js
│   └── learning.js     <- práctica personal
├── bitacora.md
├── RENDIMIENTO.md
└── README.md
```

## Estado del proyecto

- Minireto 1: datos y exploración inicial.
- Minireto 2: indicadores con ciclos.
- Minireto 3: métodos de arreglo, agrupaciones y ranking.
- Minireto 4: reporte de negocio v0.1 y depuración de errores.
- Minireto 5: generador de datos y medición de complejidad (Big O).
- Minireto 6: diagnóstico de complejidad cuadrática.
- Minireto 7: complejidad espacial (cadena de métodos vs. una pasada).
- Minireto 8: documento de rendimiento `RENDIMIENTO.md` (v0.2).
- Minireto 9: clientes recurrentes optimizados con Set y Map, de O(n²) a O(n).
- Minireto 10: campaña de fin de año con Map (búsqueda del complemento y conteo de frecuencias).
- Minireto 11: mejor semana con ventana deslizante y par más cercano al presupuesto con dos punteros.