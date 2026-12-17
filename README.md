# Café Origen - Analítica de ventas

## ¿Qué es?

Motor de análisis de ventas de Café Origen. Lee un historial de ventas, calcula indicadores de negocio y los muestra en un reporte por consola, sin necesidad de abrir el código. Versión actual: **v0.1**.

## Cómo ejecutarlo

Requisitos: Node.js (versión LTS).

```bash
node src/reporte.js     # reporte de negocio completo
node src/explorar.js    # exploración de los datos
node src/pruebas.js     # pruebas de las funciones con ciclos
node src/verificar.js   # verifica que ciclo y métodos den el mismo resultado
node src/depuracion.js  # COMPLEMENTARIO: reproduce los errores reportados
node src/medir.js       # mide cuántas operaciones hace cada función (Big O) 
```
> **Nota:** `src/depuracion.js` no es un entregable del Minireto 4. Es un
> archivo complementario que se agregó para reproducir los dos errores
> reportados (ciudad duplicada y NaN en un día sin ventas) con versiones
> defectuosas de ejemplo, y así mantener `analitica.js` limpio y ordenado.

## Preguntas que responde

- ¿Cuánto se vendió en total y cuántas unidades salieron?
- ¿Cuál fue la venta más grande?
- ¿Cuánto gasta en promedio un cliente por compra (ticket promedio)?
- ¿Cuánto se vendió en cada ciudad?
- ¿Cuántas unidades se vendieron de cada producto?
- ¿Cuáles son los 3 productos que más dinero generaron?
- ¿Cómo le fue a un día específico? (y qué muestra un día sin ventas)
- ¿Cómo crece el trabajo de cada función cuando crecen los datos?

## Estructura del proyecto

```
cafe-origen-analitica/
├── src/
│   ├── datos.js
│   ├── analitica.js
│   ├── explorar.js
│   ├── pruebas.js
│   ├── verificar.js
│   ├── depuracion.js   <- complementario (no lo pide el reto)
│   ├── reporte.js
│   ├── generador.js
│   └── medir.js
├── bitacora.md
└── README.md
```

## Estado del proyecto

- Minireto 1: datos y exploración inicial.
- Minireto 2: indicadores con ciclos.
- Minireto 3: métodos de arreglo, agrupaciones y ranking.
- Minireto 4: reporte de negocio v0.1 y depuración de errores.
- Minireto 5: generador de datos y medición de complejidad (Big O).