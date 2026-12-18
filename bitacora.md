# Bitácora de análisis — Café Origen

## Mini Reto 1
¿por qué tengo que separar la lista de objetos de las funciones y otro archivo para los console.log?
R/. Porque la arquitectura con sistema de módulos de Node.js permite que se sistematice la información por eso dividimos los archivos en: el arregloque es la base de datos (datos.js); el archivo donde se realizan las operaciones (analitica) y el motor que junta ambos archivos, ejecuta los calculos y muestra los resultados en la consola (explorar.js)

module.exports: Es la forma en que un archivo dice "esto es lo que ofrezco al resto del mundo".

require("./archivo"): Es la forma en que otro archivo dice "traeme lo que exportó ese archivo para usarlo aquí".

### Diccionario de datos
| Propiedad | Tipo de dato | Significado |
|---|---|---|
| id | Number | Identificador único de cada registro de venta. |
| fecha | String | Fecha en la que se realizó la venta. |
| cliente | String | Código que identifica al cliente. |
| producto | String | Nombre del producto vendido. |
| ciudad | String | Ciudad asociada a la venta. |
| cantidad | Number | Cantidad de unidades registradas en la venta. |
| precio | Number | Valor numérico del precio registrado para el producto. |

- length: es una propiedad del arreglo, no de cada venta; indica el total de registros (12).

### Casos borde detectados

### 1. Diferencia en el nombre de la ciudad
- Situación: el registro con ID 5 contiene "medellín" en minúscula.
- Decisión: se conserva el dato original y se normaliza con `trim().toLowerCase()` dentro de `ventasPorCiudad`.

### 2. Cantidad igual a cero
- Situación: el registro con ID 8 tiene una cantidad de 0.
- Decisión: se conserva el registro. Aporta 0 en `totalVendido` y `unidadesVendidas`, y se excluye del `ticketPromedio` porque no es una compra válida.

### 3. Clientes repetidos
- Situación: los códigos C01, C02 y C03 aparecen en varios registros.
- Decisión: conservar todos los registros, porque un mismo cliente puede realizar varias compras. No se consideran duplicados únicamente por compartir el código de cliente.

### Duda resuelta
"precio" es el precio **unitario**: el mismo producto conserva el mismo precio
sin importar la cantidad vendida. Por eso valor de la venta = cantidad × precio.

## Minireto 2 - Los números del día: recorrer, filtrar y acumular
```
valorVenta(venta)
  devolver venta.cantidad × venta.precio
```
```
totalVendido(ventas)
  recorre: cada venta
  condición: ninguna (si cantidad es 0, el valor es 0 y no afecta)
  acumula: suma el valorVenta de cada venta
  inicia: total = 0
  al final: devolver total
```
```
unidadesVendidas(ventas)
  recorre: cada venta
  condición: ninguna
  acumula: suma venta.cantidad
  inicia: unidades = 0
  al final: devolver unidades
```
```
ventaMayor(ventas)
  recorre: cada venta
  condición: si es la primera, o si su valor supera al de la mayor guardada
  guarda: el registro completo
  inicia: mayor = null
  vacío: devuelve null
```
```
ticketPromedio(ventas)
  recorre: cada venta
  condición: solo cuenta si cantidad > 0
  acumula: total de valores y contador de ventas válidas
  inicia: total = 0, validas = 0
  al final: si validas es 0, devolver 0; si no, total / validas
```
```
ventasPorCiudad(ventas, ciudad)
  recorre: cada venta
  condición: venta.ciudad.trim().toLowerCase() === ciudad.trim().toLowerCase()
  acumula: suma valorVenta de las que cumplen
  inicia: total = 0
``` 

### Trazas manuales

### Traza de totalVendido

| Vuelta | id | cantidad × precio | valor | total después |
|---|---|---|---|---|
| inicio | | | | 0 |
| 1 | 1 | 2 × 42.000 | 84.000 | 84.000 |
| 2 | 2 | 1 × 26.000 | 26.000 | 110.000 |
| 3 | 3 | 1 × 95.000 | 95.000 | 205.000 |
| 4 | 4 | 1 × 42.000 | 42.000 | 247.000 |
| 5 | 5 | 3 × 45.000 | 135.000 | 382.000 |
| 6 | 6 | 2 × 26.000 | 52.000 | 434.000 |
| 7 | 7 | 1 × 120.000 | 120.000 | 554.000 |
| 8 | 8 | 0 × 42.000 | 0 | 554.000 |
| 9 | 9 | 2 × 45.000 | 90.000 | 644.000 |
| 10 | 10 | 4 × 42.000 | 168.000 | 812.000 |
| 11 | 11 | 1 × 95.000 | 95.000 | 907.000 |
| 12 | 12 | 3 × 26.000 | 78.000 | 985.000 |

Resultado a mano: 985.000. El programa devuelve 985000. Coincide.

### Traza de ventaMayor

| Vuelta | id | valor | ¿Reemplaza? | mayor después |
|---|---|---|---|---|
| inicio | | | | null |
| 1 | 1 | 84.000 | sí (es null) | id 1 |
| 2 | 2 | 26.000 | no | id 1 |
| 3 | 3 | 95.000 | sí (> 84.000) | id 3 |
| 4 | 4 | 42.000 | no | id 3 |
| 5 | 5 | 135.000 | sí | id 5 |
| 6 | 6 | 52.000 | no | id 5 |
| 7 | 7 | 120.000 | no | id 5 |
| 8 | 8 | 0 | no | id 5 |
| 9 | 9 | 90.000 | no | id 5 |
| 10 | 10 | 168.000 | sí | id 10 |
| 11 | 11 | 95.000 | no | id 10 |
| 12 | 12 | 78.000 | no | id 10 |

Resultado a mano: registro id 10 (168.000). El programa devuelve el id 10. Coincide.

### Traza de ticketPromedio

| Vuelta | id | ¿cantidad > 0? | total | validas |
|---|---|---|---|---|
| inicio | | | 0 | 0 |
| 1 | 1 | sí | 84.000 | 1 |
| 2 | 2 | sí | 110.000 | 2 |
| 3 | 3 | sí | 205.000 | 3 |
| 4 | 4 | sí | 247.000 | 4 |
| 5 | 5 | sí | 382.000 | 5 |
| 6 | 6 | sí | 434.000 | 6 |
| 7 | 7 | sí | 554.000 | 7 |
| 8 | 8 | no | 554.000 | 7 |
| 9 | 9 | sí | 644.000 | 8 |
| 10 | 10 | sí | 812.000 | 9 |
| 11 | 11 | sí | 907.000 | 10 |
| 12 | 12 | sí | 985.000 | 11 |

Resultado a mano: 985.000 / 11 ≈ 89.545,45. El programa devuelve 89545.4545... Coincide.

### Comportamiento con arreglo vacío

| Función | Con `[]` devuelve | Razón |
|---|---|---|
| totalVendido | 0 | El acumulador inicia en 0 y no hay vueltas |
| unidadesVendidas | 0 | Igual que el anterior |
| ventaMayor | null | No existe ningún registro que devolver |
| ticketPromedio | 0 | Se evita dividir 0/0 (daría NaN) con `if (validas === 0)` |
| ventasPorCiudad | 0 | No hay ventas que sumar |

## Minireto 3 - Métodos de arreglo, agrupaciones y rankings

### Preguntas de la sesión por función

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
|---|---|---|---|---|---|
| totalVendidoM | Cada venta | Nada | Nada (valorVenta se calcula dentro del reduce) | Suma de valorVenta, inicia en 0 | No agrupo |
| unidadesVendidasM | Cada venta | Nada | Nada | Suma de cantidad, inicia en 0 | No agrupo |
| ventasPorCiudadM | Cada venta | Las de la ciudad buscada (normalizada) | Cada venta a su valor (map) | Suma de valores, inicia en 0 | No agrupo |
| totalPorCiudad | Cada venta | Nada | Nombre de ciudad normalizado | Dinero por ciudad | Diccionario: clave = ciudad normalizada |
| unidadesPorProducto | Cada venta | Nada | Nombre de producto con trim | Unidades por producto | Diccionario: clave = producto |
| topProductosPorValor | Cada venta y luego cada par producto/valor | Nada; slice recorta a los k primeros | Diccionario a arreglo de objetos {producto, valor} | Dinero por producto | Diccionario por producto, luego sort descendente |

### Decisiones
- `reduce` siempre lleva valor inicial: sin él, un arreglo vacío lanzaría error en lugar de devolver 0.
- `sort` modifica el arreglo sobre el que se llama. En `topProductosPorValor` se ordena el arreglo nuevo que devuelve `Object.entries`, así `ventas` no se toca. Si se ordenara `ventas` directamente se usaría `[...ventas].sort(...)`.
- Las ciudades se normalizan con `trim().toLowerCase()` y primera letra en mayúscula, así "medellín" y "Medellín" caen en el mismo grupo.
- Cada versión con métodos se verificó contra su versión con ciclo en `verificar.js` con tres entradas (completo, un elemento, vacío): todos los pares dan OK.

## Minireto 4 - Reporte v0.1 y depuración

> **Aclaración:** el archivo `src/depuracion.js` no hace parte de lo que
> pide el Minireto 4. Se implementó por decisión propia para reproducir los
> errores reportados mediante versiones "ingenuas" (con el defecto) y
> compararlas con las versiones corregidas, manteniendo el código del
> proyecto ordenado. Las pruebas de cada error citadas abajo salen de ese archivo.

### Error 1: Bogotá aparece dos veces

- **Síntoma:** en el reporte por ciudad, "Bogotá" aparecía en dos filas con totales distintos.
- **Entrada que lo produce:** un registro con `ciudad: "Bogotá "` (espacio al final) junto a otros con `"Bogotá"`. También ocurre con `"medellín"` (id 5) frente a `"Medellín"`.
- **Hipótesis:** el diccionario usa el texto de la ciudad tal cual como clave, y para JavaScript `"Bogotá"` y `"Bogotá "` son claves distintas.
- **Prueba realizada:** en `depuracion.js` imprimí `Object.keys(...)` de la versión ingenua con una venta extra de `"Bogotá "`. Salieron 6 claves, con `"Bogotá"` y `"Bogotá "` separadas.
- **Causa:** la clave del diccionario no estaba normalizada.
- **Corrección:** `totalPorCiudad` pasa cada ciudad por `normalizarCiudad` (`trim`, `toLowerCase` y primera letra en mayúscula) antes de usarla como clave. Con la misma entrada ahora salen 4 claves.

### Error 2: ticket promedio da NaN en un día sin ventas

- **Síntoma:** al filtrar un día sin ventas, el ticket promedio mostraba `NaN`.
- **Entrada que lo produce:** el arreglo vacío que resulta de filtrar `"2026-09-07"`.
- **Hipótesis:** se divide el total entre el contador de ventas válidas y, sin ventas, ambos valen 0.
- **Prueba realizada:** en `depuracion.js` imprimí `0 / 0` (da `NaN`) y luego `ticketPromedioIngenuo([])` (también `NaN`).
- **Causa:** la división 0/0 no se protegía antes de calcular.
- **Corrección:** `ticketPromedio` tiene `if (validas === 0) return 0;` antes de dividir. `ventasDelDia` la reutiliza, así que un día sin ventas muestra ceros y el mensaje "Sin ventas".

### Comprobación final
- `node src/reporte.js` se ejecutó sin errores.
- Se buscó `NaN` y `undefined` en la salida: ninguna coincidencia.
- La sección de ciudades muestra 4 grupos, sin duplicados.


## Minireto 5 - Generador de datos y complejidad (Big O)

### Predicción

**Aclaración:** esta predicción se escribió después de ejecutar `medir.js`,
no antes. Por eso no sirve como prueba de que anticipé el resultado. Lo que
sigue es el razonamiento que hice a partir del código, y luego lo comparo con
lo medido.

Si n se multiplica por 10:
- `totalVendidoOps`: tiene un solo ciclo que visita cada venta una vez, así
  que las operaciones se multiplican por 10.
- `ventaMayorOps`: un solo ciclo con 2 operaciones por vuelta, así que también
  se multiplican por 10 (el doble de operaciones, pero el mismo crecimiento).
- `totalPorCiudadOps`: un solo ciclo y un diccionario de solo 4 claves, así que
  se multiplican por 10.
- `primeraVenta`: no tiene ciclo, un solo acceso por índice, así que no cambia
  (x1).

### Resultados medidos

| n | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|---|---|---|---|---|
| 100 | 100 | 200 | 200 | 1 |
| 1.000 | 1.000 | 2.000 | 2.000 | 1 |
| 10.000 | 10.000 | 20.000 | 20.000 | 1 |
| 100.000 | 100.000 | 200.000 | 200.000 | 1 |

Factor de crecimiento al multiplicar n por 10: x10 en las tres funciones
lineales y x1 en primeraVenta, en los tres saltos (100→1.000, 1.000→10.000
y 10.000→100.000).

### Comparación con la predicción

El razonamiento coincide con lo medido: las tres funciones lineales crecieron
x10 en cada salto y `primeraVenta` se mantuvo en 1. Como la predicción se
escribió después de medir, la coincidencia confirma que entiendo por qué el
código se comporta así, pero no demuestra una predicción previa.

### Clasificación Big O

| Función | Operaciones medidas | Big O | Justificación |
|---|---|---|---|
| totalVendidoOps | n | O(n) | Un solo `for...of` que visita cada venta una vez; 100 → 100 y 100.000 → 100.000 |
| ventaMayorOps | 2n | O(n) | Un solo ciclo con 2 operaciones por vuelta; la constante 2 no cambia el crecimiento |
| totalPorCiudadOps | 2n | O(n) | Un solo ciclo; consultar el diccionario cuesta tiempo constante (solo 4 claves) |
| primeraVenta | 1 | O(1) | Un acceso por índice sin ciclo; 100 → 1 y 100.000 → 1 |

### Notas
- Big O ignora constantes: `ventaMayorOps` hace el doble que `totalVendidoOps`, pero ambas son O(n).
- Ninguna función es O(n²): no hay un ciclo dentro de otro ciclo sobre las ventas.
- Se contaron operaciones, no segundos: el resultado no depende del computador ni del azar.

## Minireto 6 - Diagnóstico de clientesRecurrentes

> **Aclaración:** el archivo `src/tiempos.js` no hace parte de lo que pide el
> Minireto 6. Se implementó por decisión propia para verificar la función y
> medir sus tiempos, manteniendo `analitica.js` ordenado. Las mediciones
> citadas abajo salen de ese archivo.

### Verificación con los datos del Día 1
La función devuelve `["C01", "C02", "C03"]`, igual que lo calculado a mano (C01: ids 1, 4, 11; C02: ids 2, 7; C03: ids 3, 9). `tiempos.js` imprime OK.

### Traza con 5 ventas
Ventas de ejemplo (clientes): C01, C02, C03, C01, C04.

| i | j recorridos | Comparaciones | ¿Coinciden? | Acción |
|---|---|---|---|---|
| 0 (C01) | 1, 2, 3, 4 | 4 | Con j=3 (C01) | `includes` sobre `[]` da false, se agrega C01 |
| 1 (C02) | 2, 3, 4 | 3 | No | nada |
| 2 (C03) | 3, 4 | 2 | No | nada |
| 3 (C01) | 4 | 1 | No | nada |
| 4 (C04) | ninguno | 0 | - | nada |
| **Total** | | **10** | | resultado `["C01"]` |

**Generalización:** para cada `i` el ciclo interno da `n - 1 - i` vueltas, así
que el total es (n-1) + (n-2) + ... + 1 = **n(n-1)/2** comparaciones. 
Con n = 5 da 10; con n = 1.000 da 499.500; con n = 2.000 da 1.999.000 (unas
4 veces más). Es crecimiento cuadrático: **O(n²)**, porque n(n-1)/2 = n²/2 - n/2
y Big O conserva solo el término dominante.

### Tiempos medidos

| n | tiempo (ms) | veces vs. anterior |
|---|---|---|
| 1.000 | 6,18 | - |
| 2.000 | 23,43 | x3,79 |
| 4.000 | 81,60 | x3,48 |
| 8.000 | 309,15 | x3,79 |
| 16.000 | 1.099,70 | x3,56 |

El primer tamaño (n = 1.000) es el menos confiable: `console.timeEnd` marcó 12,03 ms y la tabla 6,18 ms, por ruido de medición.

En una segunda corrida los tamaños pequeños variaron mucho (hasta x5,58) por ruido de medición, y n = 16.000 tardó 1.062 ms, consistente con la primera
corrida (1.100 ms). Los factores de los tamaños grandes (x3,19 y x3,64) siguen cerca del 4 esperado.

### Análisis
Al duplicar n, el tiempo se multiplica por aproximadamente 3,6 (entre 3,48 y 3,79), cerca del 4 esperado para O(n²): (2n)² / n² = 4. Queda un poco por
debajo porque a tamaños pequeños posiblemente porque hay costos fijos y ruido de medición, que pesan menos cuando n crece. Con un crecimiento lineal habría dado x2.

### Estimaciones (escritas antes de ejecutar 100.000)
- n = 100.000: 1.099,7 ms × 39,06 ≈ 43 segundos (menor a 2 minutos, se ejecuta). 
- n = 1.000.000: 1.099,7 ms × 3.906,25 ≈ 4.296 s ≈ 72 minutos (solo estimado, no se ejecuta).

### Resultado con 100.000
- Tiempo real: 76,9 segundos (1 min 17 s).
- Comparación con la estimación (43 s): tardó más, un factor de x69,9 respecto a n = 16.000 en lugar de los x39,06 esperados para O(n²) puro. Posibles
  causas: a tamaños grandes los datos ya no caben en la memoria caché y cada acceso es más lento, y `includes` trabaja sobre una lista `recurrentes` más
  larga porque hay más clientes recurrentes distintos. La estimación de n² puro subestima el tiempo real.
- Estimación corregida para 1.000.000: con el exponente efectivo medido (~2,3) se multiplicaría por ~200 desde los 76,9 s: unas 4 horas. Los 72 minutos de la estimación original deben leerse como un mínimo.

### Costo oculto: `includes`
`recurrentes.includes(...)` recorre el arreglo `recurrentes` en cada llamada, hasta k comparaciones, donde k es el número de clientes ya guardados. Solo se
llama cuando los clientes coinciden (por el `&&`). En el peor caso suma del orden de n²/2 operaciones adicionales, así que se agrega al costo de los
ciclos pero no cambia la clasificación: la función sigue siendo **O(n²)**, con una constante mayor. No es una operación de costo 1.

### Conclusión para la gerente
El reporte de clientes recurrentes toma cada venta y la compara con todas las que vienen después, una por una, para ver si el cliente se repite. Con pocas
ventas eso es rápido, pero el trabajo no crece al mismo ritmo que los datos: crece mucho más rápido. Si el historial se duplica, el reporte tarda
aproximadamente cuatro veces más; si se multiplica por 10, tarda unas cien veces más. Por eso con los datos de prueba funcionaba bien y con el historial
anual se quedó pensando minutos. Con 100.000 ventas ya tardó más de un minuto, y con un millón tardaría varias horas (como mínimo 72 minutos según la fórmula,
y las mediciones indican que sería bastante más). No es un problema del computador ni de la memoria: es la forma en que está armado el procedimiento.
La solución es cambiarlo por uno que revise cada venta una sola vez, y así el tiempo crecerá al mismo ritmo que los datos.

## Minireto 7 - Complejidad espacial

### Recorridos y arreglos nuevos

Sea n el número de ventas y m las ventas de la ciudad buscada (m ≤ n).

| Versión | Recorridos | Arreglos nuevos | Tiempo | Espacio |
|---|---|---|---|---|
| totalCiudadCadena | 4 en el peor caso: map (n) + filter (n) + map (m) + reduce (m) | 3 (map, filter, map); el reduce devuelve un número | O(n) | O(n) |
| totalCiudadUnaPasada | 1 | 0 | O(n) | O(1) |

Detalle: la primera `map` crea además n objetos nuevos (copias de cada venta),
así que el arreglo 1 pesa más que un arreglo de números. En el peor caso
(todas las ventas son de esa ciudad, m = n) son exactamente 4 recorridos de n
elementos; si pocas ventas coinciden, los dos últimos recorren muy poco.

### Comprobación
Con `verificar.js`, ambas versiones dieron el mismo valor (OK) con los datos del
Día 1 (Medellín = 356.000, incluido el "medellín" del id 5), con arreglo vacío y
con 10.000 ventas generadas en las cuatro ciudades.

### ¿Por qué ambas son O(n) en tiempo si una recorre cuatro veces?
El trabajo de la cadena es del orden de 4n operaciones y el de una pasada, de
n. Big O describe cómo crece el trabajo cuando n crece, no cuántas operaciones
exactas se hacen, y por eso se eliminan las constantes: 4n ≤ 4·n para todo
n ≥ 1, es decir, hay una constante (4) que multiplicada por n siempre cubre
el trabajo. Cuando n se multiplica por 10, las dos versiones hacen 10 veces más
trabajo. Es lo mismo que vimos en el Minireto 5 con `ventaMayorOps` (2n) frente
a `totalVendidoOps` (n): ambas O(n). La constante sí importa en la práctica (la
cadena es más lenta y gasta más memoria), pero no cambia la clasificación.

### Complejidad espacial de todas las funciones del motor

| Función | Memoria adicional | Por qué |
|---|---|---|
| valorVenta | O(1) | Una multiplicación |
| normalizarCiudad | O(1) | Un texto corto temporal |
| totalVendido, unidadesVendidas | O(1) | Un acumulador numérico |
| ventaMayor | O(1) | Guarda una referencia a una venta existente, no la copia |
| ticketPromedio | O(1) | Dos números (total y válidas) |
| ventasPorCiudad | O(1) | Un acumulador numérico |
| totalVendidoM, unidadesVendidasM | O(1) | `reduce` con acumulador numérico |
| ventasPorCiudadM | O(n) | `filter` y `map` crean arreglos de hasta n elementos |
| totalPorCiudad | O(c) | El diccionario tiene una clave por ciudad distinta (c = 4), no una por venta |
| unidadesPorProducto | O(p) | Una clave por producto distinto (p = 5) |
| topProductosPorValor | O(p) | Diccionario de p claves + `Object.entries` + `map` de p elementos; `slice` agrega k |
| ventasDelDia | O(n) | `filter` crea el arreglo `delDia` (hasta n ventas) |
| clientesRecurrentes | O(n) | `recurrentes` puede llegar a tener un cliente por cada par de ventas, hasta n/2 |
| totalVendidoOps, ventaMayorOps, primeraVenta | O(1) | Solo el contador y un acumulador |
| totalPorCiudadOps | O(c) | Diccionario de ciudades distintas |
| generarVentas | O(n) | Construye el arreglo de n ventas (es su propósito) |
| totalCiudadCadena | O(n) | 3 arreglos intermedios |
| totalCiudadUnaPasada | O(1) | Solo un número |

Sobre `totalPorCiudad` y `topProductosPorValor`: su memoria depende de cuántos
grupos distintos hay (ciudades o productos), no de cuántas ventas hay. Con una
lista fija de 4 ciudades y 5 productos, el diccionario no crece aunque n llegue
a 1.000.000, así que en la práctica es constante. En general es O(c) y O(p), y
en el peor caso (cada venta con una ciudad o producto distinto) llegaría a O(n).
En `topProductosPorValor`, además, `sort` actúa sobre un arreglo de p elementos
creado por `Object.entries`, no sobre `ventas`.

### Decisión: qué versión queda en el motor
Queda **`totalCiudadUnaPasada`**.
- **Recursos:** el servidor del marketplace tiene memoria limitada. La cadena
  crea 3 arreglos (y n copias de objetos) por cada consulta de ciudad; con
  millones de ventas esa memoria extra importa. La una pasada no crea ninguno.
  En tiempo ambas son O(n), pero la una pasada hace una cuarta parte del
  recorrido en el peor caso.
- **Legibilidad:** la cadena se lee como una receta (normaliza, filtra,
  transforma, suma) y cada paso se puede cambiar por separado. Es su ventaja
  real. Pero la una pasada es corta, tiene un solo `if` y se entiende igual de
  bien; aquí la legibilidad no se pierde.
- **Conclusión:** la cadena sería razonable con pocos datos o en scripts
  puntuales. Para el motor, que corre en un servidor con memoria limitada, gana
  la una pasada. Es equivalente a `ventasPorCiudad` (Minireto 2), así que la
  función ya existía con ciclo; la cadena queda solo como ejemplo documentado
  
## Minireto 8 - Documento de rendimiento (v0.2)

> **Aclaración:** el archivo `src/rendimiento.js` no hace parte de lo que pide
> el Minireto 8. Se implementó por decisión propia para obtener el tiempo
> medido de cada función con n = 10.000 y llenar `RENDIMIENTO.md` con
> evidencia.

### Qué se hizo
- Se creó `RENDIMIENTO.md` en la raíz con la clasificación de todas las
  funciones del motor (tiempo, espacio, justificación con el código y medición),
  la proyección a 1.000.000 de ventas, los riesgos ordenados y el plan de
  optimización.

### Mediciones con n = 10.000 (mediana de varias repeticiones)

| Función | Tiempo (ms) |
|---|---|
| valorVenta | < 0,001 |
| normalizarCiudad | 0,001 |
| totalVendido | 0,113 |
| unidadesVendidas | 0,087 |
| ventaMayor | 0,097 |
| ticketPromedio | 0,018 |
| ventasPorCiudad | 0,226 |
| totalVendidoM | 0,078 |
| unidadesVendidasM | 0,073 |
| ventasPorCiudadM | 0,349 |
| totalPorCiudad | 1,429 |
| unidadesPorProducto | 0,487 |
| topProductosPorValor | 0,496 |
| ventasDelDia | 0,127 |
| **clientesRecurrentes** | **422,134** |
| totalCiudadCadena | 1,367 |
| totalCiudadUnaPasada | 0,624 |
| generarVentas | 1,079 |

Los tiempos menores a 1 ms son ruidosos: `ticketPromedio` salió más rápida que
`totalVendido` aunque hace el mismo recorrido con una condición extra, y ambas
son O(n). `valorVenta` marcó 0 porque una multiplicación es más rápida que la
resolución del reloj.

### Proyección a 1.000.000 de ventas
- Funciones lineales: se multiplica por 100 (por ejemplo, `totalVendido` pasa
  de 0,113 ms a ≈ 11 ms).
- `clientesRecurrentes`: dos escenarios, no un intervalo garantizado:
  **2,1 horas** (cuadrático puro desde n = 100.000 con 76,9 s) o **4,3 horas**
  (exponente efectivo medido ≈ 2,3). Desde n =
  10.000 con cuadrático puro daría 70 minutos, pero de 10.000 a 100.000 el
  tiempo creció x182 y no x100, así que esa cota es poco confiable.
- Son extrapolaciones: a ese tamaño influyen la memoria caché y el recolector
  de basura.

### Riesgos (de mayor a menor)
1. `clientesRecurrentes`: tiempo cuadrático.
2. `totalCiudadCadena`: memoria O(n) y 2,2 veces más lenta que la versión de
   una pasada (1,367 ms frente a 0,624 ms).
3. `ventasDelDia` y `ventasPorCiudadM`: memoria O(n) por el `filter`.
4. `topProductosPorValor`.
5. `totalPorCiudad` y `unidadesPorProducto`.
6. Funciones O(n) con memoria O(1).
7. Funciones O(1).

Criterio: primero cuánto crece el tiempo, luego la memoria adicional, y por
último si el costo depende de algo que puede crecer.

### Plan de optimización (solo idea)
- **Trabajo que se repite:** cada venta se compara con todas las siguientes, y
  `includes` recorre otra vez la lista de clientes ya anotados.
- **Información a guardar:** un diccionario de conteos por cliente, llenado en
  una sola pasada; los recurrentes son los que tienen conteo ≥ 2.
- **Resultado esperado:** de O(n²) a O(n), con memoria O(k) (k = clientes
  distintos). No se implementa todavía.

### Revisión de un compañero
-   **Revisor:** Ramael

-   **Observación:**

    El documento se entiende y tiene una estructura lógica. Primero
    explica cómo se hicieron las mediciones, después clasifica las
    funciones, compara sus comportamientos y finalmente propone una
    optimización. Es especialmente acertado que diferencie el
    crecimiento teórico (Big O) de los tiempos medidos, porque evita
    confundir velocidad puntual con eficiencia algorítmica.

    Encontré cuatro aspectos que convendría revisar:

    1.  **Proyección de `clientesRecurrentes`:** hay una inconsistencia
        matemática. Si se parte de 76,9 segundos y se multiplica por
        `10^2.3`, el resultado es aproximadamente 15.336 segundos, es
        decir, 4,26 horas. La cifra de 2,1 horas corresponde al
        crecimiento cuadrático puro. Conviene aclarar que son dos
        escenarios distintos, no un intervalo garantizado.

    2.  **Complejidad de `totalCiudadCadena`:** la clasificación O(n) en
        tiempo es correcta si se hacen una cantidad constante de
        recorridos. Sin embargo, decir que crea n copias de objetos
        depende de cómo esté implementado el `map`. Conviene comprobarlo
        directamente en el código.

    3.  **Complejidad de `topProductosPorValor`:** O(n + p log p) es
        correcta. La justificación también es importante: ordenar los
        productos agrupados no equivale a ordenar todas las ventas. Es
        un buen ejemplo de cómo identificar qué estructura de datos está
        pagando el costo de `sort`.

    4.  **Orden de `clientesRecurrentes`:** la observación sobre el
        orden de salida es pertinente. Un diccionario puede conservar el
        orden de primera aparición, pero eso no garantiza reproducir el
        orden de primera repetición de la implementación original. Es
        una diferencia funcional que debe verificarse.

-   **Respuesta:**

    Aceptaría las observaciones y haría los siguientes ajustes:

    -   Precisar la proyección de `clientesRecurrentes` como dos
        escenarios estimados: 2,1 horas bajo crecimiento cuadrático y
        4,3 horas bajo el exponente efectivo observado.
    -   Verificar en el código si `totalCiudadCadena` realmente crea
        copias de objetos o solamente arreglos intermedios.
    -   Mantener la clasificación de `topProductosPorValor`, porque su
        complejidad está correctamente justificada.
    -   Probar la versión optimizada de `clientesRecurrentes` con los 12
        registros originales para comprobar que conserva el resultado y
        el orden esperado.

    La estructura general del documento se puede conservar. No considero
    necesario reescribirlo: los ajustes son puntuales y mejoran la
    precisión técnica.

-   **Ajustes aplicados:**

    -   **Proyección:** en `RENDIMIENTO.md` y en esta bitácora, 2,1 h y
        4,3 h ahora aparecen como dos escenarios (cuadrático y medido), no
        como un intervalo.
    -   **Copias de objetos:** se revisó el código de `totalCiudadCadena`.
        El primer `map` devuelve `{ ...venta, ciudad: ... }`: el operador de
        propagación crea un objeto nuevo por cada venta, así que sí hay n
        copias de objetos además de los 3 arreglos. Se dejó anotado en la
        tabla de `RENDIMIENTO.md`.
    -   **`topProductosPorValor`:** sin cambios.
    -   **Orden de `clientesRecurrentes`:** queda pendiente para cuando se
        implemente la versión optimizada; el Minireto 8 pide solo la idea.
        (Resuelto en el Minireto 9, ver "Probar".)

## Minireto 9 - Optimización de clientes recurrentes (Set y Map)

Meta del marketplace: cualquier reporte debe responder en menos de 1 segundo
con 100.000 ventas. La versión original tardó 76,9 s con 100.000 (Minireto 6).

### 1. Entender
- **Entrada:** un arreglo `ventas` con la estructura del Día 1. Solo importa la
  propiedad `cliente`.
- **Salida:** un arreglo con los códigos de los clientes que compraron más de
  una vez, cada uno **una sola vez** (sin repetidos).
- **Restricciones:** no modificar `ventas`; con 100.000 ventas debe tardar
  menos de 1 s; el orden de salida puede cambiar respecto a la original, así
  que se comparan los resultados ordenados.

### 2. Ejemplos con casos borde

| Entrada (clientes) | Salida esperada | Por qué |
|---|---|---|
| Día 1 (12 ventas) | C01, C02, C03 | C01 compra 3 veces; C02 y C03, 2 veces |
| `[]` | `[]` | No hay ventas |
| C01 | `[]` | Una sola venta no es recurrencia |
| C01, C02, C03 | `[]` | Todos distintos |
| C01, C01, C01 | C01 | Aparece una vez en la salida aunque compre 3 veces |

### 3. Fuerza bruta y su complejidad
Es la función original del compañero: compara cada venta con todas las
siguientes (ciclos anidados) y usa `includes` para no repetir. Hace
n(n-1)/2 comparaciones: **O(n²)** en tiempo y O(n) en memoria
(ver Minireto 6).

### 4. Idea de optimización
El trabajo repetido es volver a buscar a un cliente que ya se vio. Si se guarda
cada cliente visto en una estructura donde preguntar "¿ya lo vi?" cuesta
O(1), basta **un solo recorrido**:
- **Set:** un Set `vistos` y otro `recurrentes`. Si el cliente ya está en
  `vistos`, se agrega a `recurrentes`; si no, se agrega a `vistos`. Como un Set
  no admite repetidos, desaparece el `includes`.
- **Map:** guarda cuántas compras hizo cada cliente (clave = cliente, valor =
  compras). Los recurrentes son los que tienen 2 o más.

### 5. Implementar
En `analitica.js` (sección MINIRETO 9):
- `clientesRecurrentesSet(ventas)`: usa `has` y `add`.
- `comprasPorCliente(ventas)`: devuelve el Map de compras, usa `has`, `get` y
  `set`. Con el Día 1: C01 => 3, C02 => 2, C03 => 2, y los demás => 1.
- `clientesRecurrentesMap(ventas)`: recorre ese Map y se queda con los que
  tienen 2 o más compras.

### 6. Probar
`src/recurrentes.js` compara las tres versiones con los resultados ordenados
(`[...arr].sort()`, copia para no modificar el original):

| Conjunto de prueba | Recurrentes | Resultado |
|---|---|---|
| Día 1 (12 ventas) | 3 (C01, C02, C03) | OK |
| 5.000 ventas generadas | 1.318 | OK |
| Arreglo vacío | 0 | OK |

Sobre el orden (pendiente del Minireto 8): con el Día 1 las tres versiones
devuelven C01, C02, C03 en el mismo orden. Con datos generados el orden puede
cambiar: la original anota a cada cliente en el orden de su **primera
compra** (el ciclo de `i` avanza en orden); el Map también, porque guarda las
claves en el orden en que se agregan, así que da el **mismo orden que la
original**; el Set los anota en el orden de su **segunda compra**, que puede
ser distinto. Los clientes son los mismos, por eso se compara ordenado.

### Tiempos medidos (`console.time`)

| n | Original (ms) | Set (ms) | Map (ms) |
|---|---|---|---|
| 1.000 | 3,35 | 0,06 | 0,07 |
| 10.000 | 360,91 | 0,80 | 1,18 |
| 100.000 | no se ejecuta (76.900 ms en el Minireto 6) | 8,55 | 8,14 |

- **Set y Map crecen lineal:** al multiplicar n por 10, el tiempo se multiplica
  por unas 10 (0,06 → 0,80 → 8,55 ms). Son **O(n)**.
- **La original crece cuadrático:** de 1.000 a 10.000 se multiplicó por 108
  (cerca de 10² = 100). Es **O(n²)**.
- Con 100.000 ventas, Set y Map tardan unos **8 ms**, muy por debajo del
  segundo que exige el marketplace. La original tardó 76,9 s: unas 9.000 veces
  más.
- Una segunda corrida dio valores casi iguales (Set 9,1 ms y Map 8 ms con
  100.000).

### Intercambio entre tiempo y memoria
- **Tiempo:** pasa de O(n²) a **O(n)**: un solo recorrido y cada consulta al Set
  o al Map cuesta O(1).
- **Memoria:** las versiones nuevas guardan a cada cliente distinto una vez
  (`vistos` y `recurrentes` en el Set; el Map de compras). Eso es **O(k)**, con
  k = clientes distintos. En el peor caso (todos los clientes distintos) k = n,
  así que la memoria extra es **O(n)**. Con el generador hay hasta n/3
  clientes distintos, así que sigue siendo proporcional a n.
- La original también usaba O(n) (el arreglo `recurrentes`), pero las nuevas
  guardan **más** cosas: también los clientes que compraron una sola vez.
- **Conclusión:** se gasta un poco más de memoria (proporcional a los clientes)
  a cambio de pasar de minutos a milisegundos. Con el límite del marketplace
  (1 s) el intercambio vale la pena.

## Minireto 10 - Campaña de fin de año (complementos y frecuencias)

Notación: m = productos del catálogo (8), n = ventas, k = clientes distintos,
c = ciudades, p = productos distintos.

### Catálogo
Se creó `src/catalogo.js` con los 8 productos como arreglo de objetos
`{ producto, precio }`, igual que `ventas` en `datos.js`.

### comboRegalo: fuerza bruta
`comboRegaloFuerzaBruta(catalogo, valor)` prueba todos los pares (i, j) con
j > i. Con j > i no se repite un par ni se usa el mismo producto dos veces.
- Pares probados: m(m-1)/2. Con 8 productos son 28 pares.
- **Tiempo O(m²)** (ciclos anidados, igual que `clientesRecurrentes`) y
  **memoria O(1)**.

### comboRegalo: versión optimizada (búsqueda del complemento)
`comboRegalo(catalogo, valor)` recorre el catálogo **una sola vez** con un Map
`vistos` (precio -> producto). Para cada producto calcula el complemento
(valor - precio) y pregunta si ya apareció. Si sí, devuelve los dos productos;
si no, guarda el producto actual y sigue. Si termina el recorrido, devuelve
`null`.

Se pregunta **antes** de guardar el producto actual: así un producto nunca se
empareja consigo mismo (con 84.000 = 2 × 42.000 devuelve `null` y no "Huila
500 g + Huila 500 g").

### Traza de comboRegalo con 87.000

| Vuelta | Producto | Precio | Complemento (87.000 - precio) | ¿Está en `vistos`? | `vistos` después |
|---|---|---|---|---|---|
| 1 | Origen Nariño 250 g | 26.000 | 61.000 | no | {26.000} |
| 2 | Origen Huila 500 g | 42.000 | 45.000 | no | {26.000, 42.000} |
| 3 | Origen Sierra 500 g | 45.000 | 42.000 | **sí** | se detiene |

Resultado: **Origen Huila 500 g + Origen Sierra 500 g** (42.000 + 45.000 =
87.000). Solo hizo 3 vueltas; la fuerza bruta necesitó revisar 8 pares
(los 7 de Nariño y luego Huila con Sierra).

### Pruebas de comboRegalo (`src/campana.js`)

| Valor | Fuerza bruta | Optimizada | ¿Iguales? |
|---|---|---|---|
| 87.000 | Origen Huila 500 g + Origen Sierra 500 g | igual | OK |
| 61.000 | Origen Nariño 250 g + Taza de cerámica | igual | OK |
| 50.000 (sin combinación) | null | null | OK |
| 84.000 (un mismo producto dos veces) | null | null | OK |
| catálogo vacío | - | null | - |

### productoEstrellaPorCiudad
Patrón de **conteo de frecuencias**: un Map por ciudad (`ciudad -> Map de
producto -> veces`). Se cuentan los **registros** de venta (cuántas veces
aparece el producto), no las unidades, porque el enunciado pide "el que más
veces aparece". Las ciudades se normalizan con `normalizarCiudad`, así
"medellín" cuenta como Medellín.

**Regla de desempate:** si dos o más productos tienen las mismas apariciones,
gana el que apareció **primero** en las ventas de esa ciudad. Funciona porque
el Map conserva el orden en que se agregan las claves y el máximo solo se
reemplaza con `>` (no con `>=`).

Con los datos del Día 1:

| Ciudad | Producto estrella | Veces | Nota |
|---|---|---|---|
| Medellín | Origen Huila 500 g | 2 | Incluye la venta de "medellín" (id 5, Sierra) en el conteo |
| Bogotá | Origen Nariño 250 g | 3 | |
| Cali | Prensa francesa | 1 | **Empate** de 3 productos con 1 vez; gana Prensa francesa (id 3, la primera de Cali) |
| Pereira | Origen Huila 500 g | 1 | Única venta |

La venta 8 (cantidad 0) se cuenta como aparición. Si se excluyera, Cali
seguiría con Prensa francesa, así que no cambia el resultado. Con arreglo
vacío devuelve `{}`.

### primerClienteUnico
Dos recorridos y un Map:
1. **Recorrido 1:** cuenta las compras de cada cliente. Se reutiliza
   `comprasPorCliente` del Minireto 9.
2. **Recorrido 2:** recorre las ventas **en orden** y devuelve el primer
   cliente con 1 compra.

Con el Día 1: C01 (3 compras), C02 (2), C03 (2), C01 otra vez, y en la venta 5
aparece **C04**, que tiene 1 compra -> devuelve **C04**. OK.

Casos borde: arreglo vacío -> `null`; todos los clientes repiten -> `null`.

No se puede hacer en un solo recorrido: al ver a C04 en la venta 5 todavía no se
sabe si volverá a comprar más adelante. Por eso primero se cuenta todo.

### Clasificación de complejidad

| Función | Tiempo | Memoria | Justificación |
|---|---|---|---|
| comboRegaloFuerzaBruta | O(m²) | O(1) | Ciclos anidados: m(m-1)/2 pares |
| comboRegalo | **O(m)** | O(m) | Un solo recorrido; `has`, `get` y `set` del Map cuestan O(1); el Map guarda hasta m precios |
| productoEstrellaPorCiudad | **O(n)** | O(c·p) | Un recorrido de las ventas con operaciones O(1) del Map, más un recorrido de los conteos (como mucho n entradas): O(2n) = O(n) |
| primerClienteUnico | **O(n)** | O(k) | Dos recorridos de n: O(2n) = O(n); el Map guarda un conteo por cliente distinto |

Las tres funciones pedidas son lineales en el tamaño de su entrada (el
catálogo en `comboRegalo`, las ventas en las otras dos). Comprobación rápida
con el generador: `productoEstrellaPorCiudad` tardó 2,1 ms con 10.000 ventas
y 14,9 ms con 100.000; `primerClienteUnico` 1,2 ms y 9,5 ms. Al multiplicar
n por 10, el tiempo se multiplicó por unas 7 a 8 (cerca de 10, con el ruido de
los tiempos pequeños), no por 100.

## Minireto 11 - Ventana deslizante y dos punteros

Notación: d = número de días, k = tamaño de la ventana (7 para una semana),
m = productos del catálogo (8). Los totales diarios de septiembre están en
`src/ventasDiarias.js`, en miles de pesos. La posición 0 es el 1 de
septiembre, por eso las funciones devuelven `inicio` como **número de día**
(posición + 1).

### mejorSemanaBruta (fuerza bruta)
Para cada día de inicio posible suma sus k días **desde cero**. Hay d - k + 1
ventanas y cada una suma k días: **O(d·k)** en tiempo y O(1) en memoria. Con
k fijo en 7 es O(7d) = O(d), pero si k crece (por ejemplo, el mejor mes o el
mejor trimestre), el trabajo crece con d·k.

### mejorSemana (ventana deslizante)
1. Suma la primera ventana (días 1 a 7) una sola vez.
2. Para mover la ventana un día no vuelve a sumar todo: **suma el día que
   entra y resta el día que sale**.

Cada día entra a la ventana una vez y sale una vez: **O(d)** en tiempo, sin
importar k, y O(1) en memoria (solo el total de la ventana y el mejor).

**Empate:** si dos semanas tienen el mismo total, se queda con la primera
(`>` y no `>=`), igual en las dos versiones.

### Las tres primeras posiciones de la ventana

```
Día:     1    2    3    4    5    6    7    8    9   10
Venta: 320  410  280  390  510  620  700  300  290  450

Ventana 1 (días 1 a 7):
       [320  410  280  390  510  620  700] 300  290
       total = 3.230 (se suma completa una sola vez)

Ventana 2 (días 2 a 8):
  320  [410  280  390  510  620  700  300] 290
   sale 320, entra 300
       total = 3.230 - 320 + 300 = 3.210

Ventana 3 (días 3 a 9):
  320  410  [280  390  510  620  700  300  290]
        sale 410, entra 290
       total = 3.210 - 410 + 290 = 3.090
```

Con la fuerza bruta, la ventana 3 se habría calculado sumando los 7 días otra
vez: 280 + 390 + 510 + 620 + 700 + 300 + 290 = 3.090. El resultado es el mismo
con 2 operaciones en vez de 7.

### Mejor semana de septiembre
**Del 24 al 30 de septiembre, con un total de 3.670 (es decir, $3.670.000).**
Las dos versiones devuelven `{ total: 3670, inicio: 24 }`. Los totales de las
semanas crecen casi siempre a lo largo del mes: la semana del 23 al 29 quedó
muy cerca, con 3.660.

### Casos borde
| Entrada | Resultado | Por qué |
|---|---|---|
| k = 31 (más que los 30 días) | `null` en las dos versiones | No cabe ninguna semana |
| k = 30 (todo el mes) | `{ total: 14460, inicio: 1 }` | Una sola ventana |
| Sin días (`[]`) | `null` | No hay datos |

### Comprobación con 100.000 días generados al azar
Se agregó `generarDias(n)` en `generador.js` (totales entre 200 y 800, como en
septiembre). `src/ventanas.js` compara las dos versiones y las mide con
`console.time`:

| k | Fuerza bruta (ms) | Deslizante (ms) | ¿Mismo resultado? |
|---|---|---|---|
| 7 | 0,92 | 1,04 | OK |
| 30 | 3,16 | 0,21 | OK |
| 1.000 | 90,12 | 0,16 | OK |

- Con k = 7 tardan casi lo mismo: la fuerza bruta es O(7d), y con k tan
  pequeño la diferencia se pierde en el ruido de la medición.
- Al subir k se ve la diferencia: la fuerza bruta crece con k (de 0,92 a 90 ms)
  y la ventana deslizante no (siempre menos de 1,1 ms), porque solo depende de
  d.

### parMasCercano (dos punteros)
Busca los dos productos cuya suma sea la mayor posible **sin superar** el
presupuesto.
1. Ordena una **copia** del catálogo de menor a mayor precio
   (`[...precios].sort((a, b) => a.precio - b.precio)`, sort numérico; sin la
   función de comparación `sort` ordenaría como texto). El catálogo original no
   cambia.
2. `izq` empieza en el más barato y `der` en el más caro.
   - **Si la suma se pasa:** `der` es demasiado caro incluso con el producto
     más barato que queda, así que no sirve con ningún otro: se descarta y
     `der--` (baja la suma).
   - **Si la suma cabe:** se guarda si es la mejor. Para `izq`, ese `der` ya es
     el producto más caro que cabe con él, así que `izq` no puede dar una suma
     mejor: se descarta y `izq++` (intenta subir la suma).
   - **Si la suma es exactamente el presupuesto:** no se puede mejorar, termina.
3. Termina cuando los punteros se cruzan. Si nunca cupo un par, devuelve
   `null`.

La función solo guarda sumas que cumplen `suma <= presupuesto`, así que
**nunca supera el presupuesto**.

### Traza de los punteros con presupuesto 100.000
Catálogo ordenado (en miles): 0 Filtros 18 · 1 Nariño 26 · 2 Taza 35 ·
3 Huila 500 g 42 · 4 Sierra 45 · 5 Huila 1 kg 79 · 6 Prensa 95 · 7 Molino 120

| Paso | izq | der | Suma | ¿Cabe en 100? | Mejor | Movimiento y por qué |
|---|---|---|---|---|---|---|
| 1 | 0 Filtros (18) | 7 Molino (120) | 138 | no | - | `der--`: Molino se pasa aun con el más barato |
| 2 | 0 Filtros (18) | 6 Prensa (95) | 113 | no | - | `der--`: Prensa se pasa aun con el más barato |
| 3 | 0 Filtros (18) | 5 Huila 1 kg (79) | 97 | sí | **97** | `izq++`: Filtros ya tiene su mejor pareja; hay que probar un producto más caro |
| 4 | 1 Nariño (26) | 5 Huila 1 kg (79) | 105 | no | 97 | `der--`: Huila 1 kg se pasa con Nariño y con todos los que siguen |
| 5 | 1 Nariño (26) | 4 Sierra (45) | 71 | sí | 97 | `izq++`: 71 no mejora 97; Nariño ya tiene su mejor pareja |
| 6 | 2 Taza (35) | 4 Sierra (45) | 80 | sí | 97 | `izq++`: 80 no mejora 97 |
| 7 | 3 Huila 500 g (42) | 4 Sierra (45) | 87 | sí | 97 | `izq++`: 87 no mejora 97 |
| 8 | 4 | 4 | - | - | 97 | Los punteros se cruzan: termina |

Resultado: **Filtros de papel x100 + Origen Huila 1 kg = $97.000**, que no
supera los $100.000. Con 8 productos hizo 7 sumas; la fuerza bruta habría
probado los 28 pares.

### Pruebas de parMasCercano
Cada resultado se comparó en `ventanas.js` con una verificación que prueba
todos los pares:

| Presupuesto | Resultado | Suma | Verificación |
|---|---|---|---|
| 100.000 | Filtros de papel x100 + Origen Huila 1 kg | 97.000 | OK |
| 140.000 | Origen Sierra 500 g + Prensa francesa | 140.000 (exacto) | OK |
| 40.000 (sin solución) | `null` | - | OK: los dos más baratos suman 44.000 |

### Clasificación de complejidad

| Función | Tiempo | Memoria | Justificación |
|---|---|---|---|
| mejorSemanaBruta | O(d·k) | O(1) | d - k + 1 ventanas y cada una suma k días desde cero |
| mejorSemana | **O(d)** | O(1) | La primera ventana suma k días y luego hay d - k movimientos de 2 operaciones (entra y sale): k + 2(d - k) ≤ 2d. Se eliminan las constantes: O(d), sin importar k |
| parMasCercano | **O(m log m)** | O(m) | Ordenar la copia cuesta O(m log m). Los dos punteros hacen como mucho m - 1 pasos, porque en cada paso uno de los dos se mueve hacia el otro: O(m). O(m log m) + O(m) = O(m log m): domina el ordenamiento. La copia ocupa O(m) |

Si el catálogo ya viniera ordenado por precio, `parMasCercano` sería O(m).
Con 8 productos el ordenamiento no se nota, pero con un catálogo grande es la
parte que más pesa.