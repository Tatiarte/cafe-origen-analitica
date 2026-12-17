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