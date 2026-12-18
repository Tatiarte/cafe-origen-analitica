# Rendimiento del motor de analítica - Café Origen (v0.2)

Documento técnico del rendimiento de `src/analitica.js`. Cada afirmación se
apoya en el código y en mediciones propias (Minireto 5: operaciones contadas;
Minireto 6: tiempos de `clientesRecurrentes`; Minireto 8: tiempos con
n = 10.000).

**Notación:** n = número de ventas, m = ventas de la ciudad buscada (m ≤ n),
c = ciudades distintas (4), p = productos distintos (5), k = tamaño del top.

**Cómo se midió:** tiempos con `performance.now()`, mediana de varias
repeticiones, con ventas de `generarVentas(10000)` (`src/rendimiento.js`).
Operaciones con el contador de `src/medir.js`. Los tiempos dependen del
computador; el crecimiento (Big O) no.

**Nota sobre los tiempos pequeños:** los valores menores a 1 ms son ruidosos.
Por ejemplo, `ticketPromedio` (0,018 ms) salió más rápida que `totalVendido`
(0,113 ms) aunque hace el mismo recorrido con una condición extra. Eso no
significa que haga menos trabajo: ambas son O(n). A esa escala pesan el
optimizador de Node y el ruido del computador.

## Clasificación de funciones

| Función | Qué hace | Tiempo | Espacio | Justificación (código) | Medido con n = 10.000 |
|---|---|---|---|---|---|
| valorVenta | cantidad × precio de una venta | O(1) | O(1) | Una multiplicación, sin ciclo | < 0,001 ms |
| normalizarCiudad | limpia y capitaliza un nombre | O(1) | O(1) | Operaciones sobre un texto corto | 0,001 ms |
| totalVendido | suma el valor de todas las ventas | O(n) | O(1) | Un `for...of`; un acumulador numérico | 10.000 ops; 0,113 ms |
| unidadesVendidas | suma las cantidades | O(n) | O(1) | Un `for...of`; un acumulador | 0,087 ms |
| ventaMayor | devuelve la venta de mayor valor | O(n) | O(1) | Un ciclo con 1 comparación por vuelta; guarda una referencia, no una copia | 20.000 ops; 0,097 ms |
| ticketPromedio | valor promedio por venta válida | O(n) | O(1) | Un ciclo; dos números (total y válidas) | 0,018 ms |
| ventasPorCiudad | total vendido en una ciudad | O(n) | O(1) | Un ciclo con `if`; un acumulador | 0,226 ms |
| totalVendidoM | igual que totalVendido, con `reduce` | O(n) | O(1) | `reduce` con acumulador numérico | 0,078 ms |
| unidadesVendidasM | igual que unidadesVendidas, con `reduce` | O(n) | O(1) | `reduce` con acumulador numérico | 0,073 ms |
| ventasPorCiudadM | igual que ventasPorCiudad, con métodos | O(n) | O(n) | `filter` y `map` crean arreglos de hasta m elementos (m ≤ n) | 0,349 ms |
| totalPorCiudad | total vendido por cada ciudad | O(n) | O(c) | Un `reduce`; el diccionario tiene una clave por ciudad distinta, no por venta | 20.000 ops (versión instrumentada); 1,429 ms |
| unidadesPorProducto | unidades por cada producto | O(n) | O(p) | Un `reduce`; una clave por producto distinto | 0,487 ms |
| topProductosPorValor | los k productos que más dinero generaron | O(n + p log p) | O(p) | `reduce` sobre n; `sort` solo sobre los p productos (no sobre `ventas`) | 0,496 ms |
| ventasDelDia | resumen de un día | O(n) | O(n) | `filter` crea `delDia` (hasta n ventas) y luego se recorre un número constante de veces | 0,127 ms |
| clientesRecurrentes | clientes que compraron más de una vez | **O(n²)** | O(n) | Ciclos anidados: n(n-1)/2 comparaciones; `includes` recorre `recurrentes` (costo oculto, no cambia el orden); `recurrentes` puede crecer hasta n/2 | 422,134 ms (n = 8.000: 292 ms; n = 16.000: 1.062 ms; n = 100.000: 76,9 s) |
| totalCiudadCadena | total de una ciudad con map/filter/map/reduce | O(n) | O(n) | 4 recorridos en el peor caso; 3 arreglos nuevos y n copias de objetos (comprobado en el código: el primer `map` devuelve `{ ...venta, ciudad }`, un objeto nuevo por venta) | 1,367 ms |
| totalCiudadUnaPasada | igual, con un solo ciclo | O(n) | O(1) | 1 recorrido; solo un número como memoria | 0,624 ms |
| totalVendidoOps / ventaMayorOps / primeraVenta | versiones instrumentadas (cuentan operaciones) | O(n) / O(n) / O(1) | O(1) | Un ciclo con contador; `primeraVenta` es un acceso por índice | 10.000 / 20.000 / 1 ops |
| totalPorCiudadOps | instrumentada de totalPorCiudad | O(n) | O(c) | Un ciclo; consulta al diccionario de tiempo constante | 20.000 ops |
| generarVentas | crea n ventas de prueba | O(n) | O(n) | Un ciclo que agrega n objetos al arreglo | 1,079 ms |

Dato que respalda la decisión del Minireto 7: `totalCiudadCadena` tardó unas
2,2 veces más que `totalCiudadUnaPasada` (1,367 ms frente a 0,624 ms) y usa
más memoria.

## Proyección para 1.000.000 de ventas

Se calcula a partir de las mediciones, no se supone. De 10.000 a 1.000.000 los
datos se multiplican por 100:

- **Funciones O(n):** el tiempo se multiplica por 100.
- **clientesRecurrentes (O(n²)):** el tiempo se multiplicaría por 100² = 10.000
  si el comportamiento fuera cuadrático puro.

| Reporte | Medido con 10.000 | Proyección con 1.000.000 | Cálculo |
|---|---|---|---|
| totalVendido | 0,113 ms | ≈ 11 ms | × 100 |
| ventasPorCiudad | 0,226 ms | ≈ 23 ms | × 100 |
| totalCiudadUnaPasada | 0,624 ms | ≈ 62 ms | × 100 |
| totalCiudadCadena | 1,367 ms | ≈ 137 ms (más memoria) | × 100 |
| totalPorCiudad | 1,429 ms | ≈ 143 ms | × 100 |
| topProductosPorValor | 0,496 ms | ≈ 50 ms | × 100 (p es fijo) |
| ventasDelDia | 0,127 ms | ≈ 13 ms | × 100 |
| **clientesRecurrentes** | 422 ms | **≈ 2,1 h (escenario cuadrático) o ≈ 4,3 h (escenario medido)** | ver abajo |

**Cálculo de clientesRecurrentes:**
- Desde n = 10.000 con cuadrático puro: 422 ms × 100² = 4.221.000 ms ≈ 70
  minutos. Es una cota inferior poco confiable: de 10.000 a 100.000 el tiempo
  pasó de 422 ms a 76.900 ms (x182, no x100), así que el crecimiento real es
  mayor que n².
- Por eso se usa la medición más grande (n = 100.000, 76,9 s) y se plantean
  **dos escenarios** distintos (no un intervalo garantizado):
  - **Escenario cuadrático:** 76,9 s × (1.000.000 / 100.000)² = 7.690 s ≈
    **2,1 horas**, si de aquí en adelante el crecimiento fuera n² puro.
  - **Escenario medido:** con el exponente efectivo medido (log(182) / log(10)
    ≈ 2,26, redondeado a 2,3): 76,9 s × 10^2,3 ≈ 15.340 s ≈ **4,3 horas**, si
    se mantiene el crecimiento observado entre 10.000 y 100.000.

Son extrapolaciones: a 1.000.000 influyen la memoria caché, el recolector de
basura y el tamaño de `recurrentes`, que a 10.000 no se notan. Para las
funciones lineales la proyección es más confiable, pero la memoria también
cuenta: `totalCiudadCadena` crearía millones de objetos y arreglos temporales
por cada consulta.

## Riesgos

Orden de mayor a menor riesgo cuando crecen los datos:

| # | Función | Por qué |
|---|---|---|
| 1 | clientesRecurrentes | Tiempo cuadrático: con 10x más datos, 100x o más de tiempo. Es la única que se vuelve inutilizable (horas) |
| 2 | totalCiudadCadena | Lineal en tiempo, pero con memoria O(n): 3 arreglos y n copias de objetos por consulta; 2,2 veces más lenta que la versión de una pasada; riesgo en un servidor con memoria limitada |
| 3 | ventasDelDia, ventasPorCiudadM | Memoria O(n) por el `filter`; riesgo medio |
| 4 | topProductosPorValor | Su costo extra (`sort`) depende de p, no de n; solo preocupa si el catálogo crece mucho |
| 5 | totalPorCiudad, unidadesPorProducto | Memoria O(c) y O(p): constante en la práctica con listas fijas |
| 6 | Funciones O(n) con O(1) de memoria | Crecen en proporción a los datos y no consumen memoria extra |
| 7 | valorVenta, normalizarCiudad, primeraVenta | O(1) |

**Criterio:** primero cuánto crece el **tiempo** al crecer los datos (un
crecimiento cuadrático domina a uno lineal), después la **memoria adicional**
(relevante por el límite del servidor) y, por último, si el costo depende de
algo que puede crecer (más ciudades o productos).

## Plan de optimización (solo idea, no implementada)

**Función de mayor riesgo:** `clientesRecurrentes`.

**¿Qué trabajo se repite?**
- Cada venta se compara con todas las siguientes, aunque ya se haya visto ese
  cliente. Un cliente con 50 compras se compara con las mismas ventas muchas
  veces.
- `recurrentes.includes(...)` vuelve a recorrer la lista de clientes ya
  anotados cada vez que hay una coincidencia.

**¿Qué información se podría guardar para no buscarla de nuevo?**
- Un diccionario de conteos: `conteo[cliente]` con las veces que aparece cada
  cliente. Se llena en **una sola pasada** (consultar y sumar en un
  diccionario es de tiempo constante).
- Los clientes recurrentes serían los que tienen `conteo >= 2`. Con eso se
  elimina la comparación venta contra venta y también el `includes`.

**Resultado esperado:** tiempo de O(n²) a O(n), con memoria O(k), donde k es
el número de clientes distintos. Se comprobaría con las mismas mediciones
(`tiempos.js`): al duplicar n, el tiempo debería duplicarse, no cuadruplicarse.

**Detalle a cuidar:** la versión actual entrega los clientes en el orden en que
se encuentra su primera repetición, y el diccionario los entrega en orden de
primera aparición. Habría que decidir si el orden importa y verificar con los
12 datos del Día 1 (C01, C02, C03).

## Minireto 12 · Comparación de v0.1 y v1.0

Medición en la Mac, Node.js v26.12.0. Ejecuté `node src/reporte.js --comparar`: una pasada de calentamiento y mediana de siete repeticiones por versión, alternando el orden. En cada tamaño se usó el mismo lote para ambas versiones. Se cronometró el cálculo y el formato del reporte completo de cada versión, sin generar las ventas ni escribir a consola durante la medición.

| Ventas generadas | v0.1 (5 secciones) | v1.0 (10 secciones) |
|---:|---:|---:|
| 10.000 | 1,95 ms | 4,31 ms |
| 100.000 | 18,47 ms | 39,76 ms |

La v0.1 reproduce las cinco secciones de la copia anterior. No incluye clientes recurrentes ni las otras cuatro secciones nuevas, por lo que estos tiempos no son una aceleración a igualdad de trabajo. La v1.0 calculó y mostró las diez secciones con 100.000 ventas en **0,16 s** de tiempo real en una ejecución con `/usr/bin/time -p`, incluyendo el arranque de Node y la generación de los datos. La selección de clientes recurrentes del reporte usa Map y no llama a la versión cuadrática.

### Complejidad de las funciones agregadas desde el Minireto 9

`n`: ventas; `u`: clientes distintos; `b`: pares ciudad-producto presentes; `m`: productos del catálogo; `d`: días; `w`: ancho de la ventana; `c`: ciudades; `p`: productos vendidos. Operaciones de Map y Set a costo promedio.

| Función | Tiempo | Espacio adicional | Uso |
|---|---|---|---|
| clientesRecurrentesSet | O(n) | O(u) | Alternativa de verificación |
| comprasPorCliente | O(n) | O(u) | Agrupar compras con Map |
| clientesRecurrentesMap | O(n) | O(u) | Sección de recurrentes |
| comboRegaloFuerzaBruta | O(m²) | O(1) | Referencia, no se usa en el reporte |
| comboRegalo | O(m) | O(m) | Buscar el complemento de cada precio |
| productoEstrellaPorCiudad | O(n) | O(b) | Contar registros por ciudad y producto |
| primerClienteUnico | O(n) | O(u) | Contar y recorrer en orden de llegada |
| generarDias | O(d) | O(d) | Datos generados para pruebas |
| mejorSemanaBruta | O(d · w) | O(1) | Referencia, no se usa en el reporte |
| mejorSemana | O(d) | O(1) | Sumar siete días con ventana deslizante |
| parMasCercano | O(m log m) | O(m) | Demostración de dos punteros, fuera del reporte |
| totalesDeSeptiembre | O(n + d) | O(d) | Acumular las ventas generadas en 30 días |
| construirReporte (v1.0) | O(n + c log c + p log p + m + d) | O(n + b + m + d) | Integra las diez secciones; solo ordena ciudades y productos |
