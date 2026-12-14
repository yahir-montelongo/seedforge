# SeedForge

![Tests](https://github.com/yahir-montelongo/seedforge/actions/workflows/test.yml/badge.svg)

Generador y editor de mazmorras roguelike en el navegador. Escribes una semilla, ajustas los parámetros y obtienes un piso de habitaciones conectadas (estilo *The Binding of Isaac*) y el mapa de celdas que sale de ese piso. La misma semilla con los mismos parámetros produce **siempre exactamente el mismo resultado**, en cualquier máquina.

**Demo:** https://yahir-montelongo.github.io/seedforge/

![SeedForge: mapa y piso generados con la semilla victoria-01](docs/Captura.png)

## Cómo funciona

Hay un solo generador que trabaja en dos escalas:

1. **Piso:** parte de una habitación en el centro de una cuadrícula y la hace crecer eligiendo, al azar, un vecino libre de una habitación ya existente, hasta llegar a la cantidad pedida. Así todas las habitaciones quedan conectadas.
2. **Mapa:** cada casilla del piso se expande a una zona de 11×9 celdas. Dentro de cada zona se coloca una habitación de tamaño impar (así siempre tiene una celda central) y se tallan pasillos en "L" solo entre habitaciones que son vecinas en el piso.

El inicio es la habitación central del piso y el jefe es la más lejana a él (distancia de Manhattan). El piso y el mapa son la misma estructura vista a dos escalas.

## Qué hace

- **Generación determinista:** un generador pseudoaleatorio con semilla (hash FNV-1a para convertir el texto en número y Mulberry32 como PRNG). No usa `Math.random()`.
- **Piso estilo Isaac:** cuadrícula de habitaciones conectadas, con inicio y jefe marcados.
- **Mapa derivado del piso:** habitaciones, pasillos, inicio y salida coinciden con el piso.
- **Cofres:** aparecen en el centro de habitaciones intermedias, nunca en el inicio ni en el jefe.
- **Validación de camino:** un recorrido en anchura (BFS) comprueba en vivo si la salida es alcanzable desde el inicio.
- **Editor con el mouse:** clic en una celda para alternarla entre muro y suelo. Si bloqueas el único camino, el estado cambia a "Sin camino".
- **Deshacer y rehacer:** historial de cambios con dos pilas (`Ctrl + Z` / `Ctrl + Y`).
- **Panel de parámetros:** tamaño del piso y cantidad de habitaciones.
- **Exportación:** descarga el mundo como JSON o el mapa como PNG.

## Cómo correrlo

No necesita instalar nada, pero usa módulos de JavaScript, así que hay que abrirlo desde un servidor local (no con doble clic en el archivo).

Con Live Server en VS Code: clic derecho en `index.html` → **Open with Live Server**.

O con Python:

```bash
python -m http.server
```

y abre `http://localhost:8000`.

## Pruebas

Requiere Node 20 o superior:

```bash
npm test
```

Las pruebas (18) cubren que el generador es determinista, que semillas distintas dan resultados distintos, que el piso tiene la cantidad de habitaciones pedida y está conectado, que los cofres caen en habitaciones intermedias y en su centro, y que la validación detecta tanto caminos válidos como un inicio encerrado. Se ejecutan automáticamente en cada push con GitHub Actions.

## Estructura

```
seedforge/
├── index.html
├── styles.css
├── package.json
├── docs/
│   └── Captura.png
├── .github/workflows/
│   └── test.yml        # CI: corre npm test en cada push
├── src/
│   ├── rng.js          # PRNG determinista con semilla
│   ├── floor.js        # Piso: cuadrícula de habitaciones conectadas
│   ├── generator.js    # Expande el piso a un mapa de celdas
│   ├── validator.js    # BFS: ¿hay camino del inicio a la salida?
│   ├── render.js       # Dibuja el mapa y el piso en <canvas>
│   └── main.js         # Conecta la interfaz, el generador y el render
└── tests/
    ├── seedforge.test.js
    └── floor.test.js
```

La lógica (`rng`, `floor`, `generator`, `validator`) está separada del dibujo, así que se puede probar sin navegador.

## Formato del JSON exportado

Ejemplo abreviado:

```json
{
  "seed": "victoria-01",
  "width": 55,
  "height": 27,
  "rooms": [{ "id": 0, "x": 14, "y": 11, "w": 5, "h": 3 }],
  "grid": [[0, 0, 0], [0, 1, 1]],
  "inicio": { "x": 16, "y": 12 },
  "salida": { "x": 49, "y": 3 },
  "treasures": [{ "x": 25, "y": 13, "room": 2 }],
  "floor": {
    "size": 7,
    "rooms": [{ "x": 3, "y": 3 }],
    "inicio": { "x": 3, "y": 3 },
    "jefe": { "x": 6, "y": 2 }
  },
  "inicioId": 0,
  "jefeId": 4
}
```

Tipos de celda: `0` muro, `1` suelo, `2` inicio, `3` salida, `4` cofre.

## Próximos pasos

- Más tipos de celda (obstáculos, puertas) con reglas de colocación.
- Tipos de habitación (tienda, secreta) elegidos desde el piso.
- Capas visibles y zoom/pan en el canvas.
- Guardar y compartir mapas por ID con un backend ligero.

## Autor

Yahir Montelongo — [GitHub](https://github.com/yahir-montelongo)