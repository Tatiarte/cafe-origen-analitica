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

