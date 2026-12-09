# SeedForge

![Tests](https://github.com/yahir-montelongo/seedforge/actions/workflows/test.yml/badge.svg)

Generador y editor de mazmorras roguelike en el navegador. Escribes una semilla, ajustas los parámetros y obtienes un mapa de habitaciones y pasillos. La misma semilla con los mismos parámetros produce **siempre exactamente el mismo mapa**, en cualquier máquina.

**Demo:** https://yahir-montelongo.github.io/seedforge/

![Seed 01](docs/Captura.png)

## Qué hace

- **Generación determinista:** un generador pseudoaleatorio con semilla (hash FNV-1a para convertir el texto en número y Mulberry32 como PRNG). No usa `Math.random()`.
- **Habitaciones sin encimarse:** coloca rectángulos aleatorios y descarta los que chocan o no dejan al menos una celda de margen.
- **Pasillos en "L":** conecta cada habitación con la siguiente, así todo el mapa queda conectado por construcción.
- **Inicio y salida:** el inicio (verde) va en la primera habitación y la salida (roja) en la última.
- **Validación de camino:** un recorrido en anchura (BFS) comprueba en vivo si la salida es alcanzable desde el inicio.
- **Editor con el mouse:** clic en una celda para alternarla entre muro y suelo. Si bloqueas el único camino, el estado cambia a "Sin camino".
- **Deshacer y rehacer:** historial de cambios con dos pilas (`Ctrl + Z` / `Ctrl + Y`).
- **Panel de parámetros:** ancho, alto y cantidad de habitaciones.
- **Exportación:** descarga el mapa como JSON (semilla, tamaño, habitaciones, matriz, inicio y salida) o como PNG.
- **Cofres:** aparecen solo dentro de habitaciones intermedias, nunca en el inicio ni en la salida.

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

## Estructura

```
seedforge/
├── index.html
├── styles.css
└── src/
    ├── rng.js        # PRNG determinista con semilla
    ├── generator.js  # Lógica pura: semilla + parámetros -> mundo
    ├── validator.js  # BFS: ¿hay camino del inicio a la salida?
    ├── render.js     # Dibuja la matriz en el <canvas>
    └── main.js       # Conecta la interfaz, el generador y el render
```

La lógica (`rng`, `generator`, `validator`) está separada del dibujo, así que se puede probar sin navegador.

## Formato del JSON exportado

```json
{
  "seed": "victoria-01",
  "width": 40,
  "height": 30,
  "rooms": [{ "id": 0, "x": 4, "y": 5, "w": 6, "h": 5 }],
  "grid": [
    [0, 0, 0],
    [0, 1, 1]
  ],
  "inicio": { "x": 7, "y": 7 },
  "salida": { "x": 30, "y": 20 }
}
```

Tipos de celda: `0` muro, `1` suelo, `2` inicio, `3` salida.

## Próximos pasos

- Pruebas automatizadas del determinismo y de la validación.
- Más tipos de celda (cofres, obstáculos) con reglas de colocación.
- Capas visibles y zoom/pan en el canvas.
- Guardar y compartir mapas por ID con un backend ligero.

## Autor

Yahir Montelongo — [GitHub](https://github.com/yahir-montelongo)
