# Bitácora de análisis — Café Origen

¿por qué tengo que separar la lista de objetos de las funciones y otro archivo para los console.log?
R/. Porque la arquitectura con sistema de módulos de Node.js permite que se sistematice la información por eso dividimos los archivos en: el arregloque es la base de datos (datos.js); el archivo donde se realizan las operaciones (analitica) y el motor que junta ambos archivos, ejecuta los calculos y muestra los resultados en la consola (explorar.js)

module.exports: Es la forma en que un archivo dice "esto es lo que ofrezco al resto del mundo".

require("./archivo"): Es la forma en que otro archivo dice "traeme lo que exportó ese archivo para usarlo aquí".


| Propiedad | Tipo de dato | Significado |
|---|---|---|
| id | Number | Identificador único de cada registro de venta. |
| fecha | String | Fecha en la que se realizó la venta. |
| cliente | String | Código que identifica al cliente. |
| producto | String | Nombre del producto vendido. |
| ciudad | String | Ciudad asociada a la venta. |
| cantidad | Number | Cantidad de unidades registradas en la venta. |
| precio | Number | Valor numérico del precio registrado para el producto. |


| length | me indica el total de registros del arreglo |

## Casos borde detectados

### 1. Diferencia en el nombre de la ciudad
- Situación: el registro con ID 5 contiene "medellín" en minúscula.
- Decisión: conservar el dato original y considerar una normalización posterior para los análisis por ciudad.

### 2. Cantidad igual a cero
- Situación: el registro con ID 8 tiene una cantidad de 0.
- Decisión: conservar el registro original y revisar si debe excluirse de los indicadores de unidades vendidas.

### 3. Clientes repetidos
- Situación: los códigos C01, C02 y C03 aparecen en varios registros.
- Decisión: conservar todos los registros, porque un mismo cliente puede realizar varias compras. No se consideran duplicados únicamente por compartir el código de cliente.

### Duda pendiente
No está especificado si la propiedad "precio" representa el precio unitario o el valor total de la venta. Se debe confirmar antes de realizar cálculos de ingresos.

# Minireto 2 - Los números del día: recorrer, filtrar y acumular

valorVenta(venta)
  devolver venta.cantidad × venta.precio

totalVendido(ventas)
  recorre: cada venta
  condición: ninguna (si cantidad es 0, el valor es 0 y no afecta)
  acumula: suma el valorVenta de cada venta
  inicia: total = 0
  al final: devolver total

unidadesVendidas(ventas)
  recorre: cada venta
  condición: ninguna
  acumula: suma venta.cantidad
  inicia: unidades = 0

ventaMayor(ventas)
  recorre: cada venta
  condición: si es la primera, o si su valor supera al de la mayor guardada
  guarda: el registro completo
  inicia: mayor = null
  vacío: devuelve null

ticketPromedio(ventas)
  recorre: cada venta
  condición: solo cuenta si cantidad > 0
  acumula: total de valores y contador de ventas válidas
  inicia: total = 0, validas = 0
  al final: si validas es 0, devolver 0; si no, total / validas

ventasPorCiudad(ventas, ciudad)
  recorre: cada venta
  condición: venta.ciudad.trim().toLowerCase() === ciudad.trim().toLowerCase()
  acumula: suma valorVenta de las que cumplen
  inicia: total = 0

  Traza de valorVenta, muestra cómo cambia el acumulador en cada vuelta:

Vuelta	id	cantidad × precio	valor	total después
inicio				0
1	1	2 × 42.000	84.000	84.000
2	2	1 × 26.000	26.000	110.000
3	3	1 × 95.000	95.000	205.000
4	4	1 × 42.000	42.000	247.000
5	5	3 × 45.000	135.000	382.000
6	6	2 × 26.000	52.000	434.000
7	7	1 × 120.000	120.000	554.000
8	8	0 × 42.000	0	554.000
9	9	2 × 45.000	90.000	644.000
10	10	4 × 42.000	168.000	812.000
11	11	1 × 95.000	95.000	907.000
12	12	3 × 26.000	78.000	985.000

Traza de ventaMayor con la muestra
Vuelta	id	valor	¿Reemplaza?	mayor después
inicio				null
1	1	84.000	sí (es null)	id 1
2	2	26.000	no	id 1
3	3	95.000	sí (> 84.000)	id 3
4	4	42.000	no	id 3
5	5	135.000	sí	id 5
6	6	52.000	no	id 5
7	7	120.000	no	id 5
8	8	0	no	id 5
9	9	90.000	no	id 5
10	10	168.000	sí	id 10
11	11	95.000	no	id 10
12	12	78.000	no	id 10

Traza de ticketPromedio parcial 
Vuelta	id	¿cantidad > 0?	total	validas
inicio			0	0
1	1	sí	84.000	1
2	2	sí	110.000	2
...	...	...	...	...
7	7	sí	554.000	7
8	8	no	554.000	7
9	9	sí	644.000	8
...	...	...	...	...
12	12	sí	985.000	11