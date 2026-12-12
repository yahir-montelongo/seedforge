import { createRNG, randInt } from "./rng.js";

const DIRECCIONES = [[1, 0], [-1, 0], [0, 1], [0, -1]];

export function generateFloor(seed, size, roomCount) {
  const rng = createRNG(seed);
  const total = Math.min(roomCount, size * size);
  const medio = Math.floor(size / 2);

  const rooms = [{ x: medio, y: medio }];
  const ocupadas = new Set([`${medio},${medio}`]);

    while (rooms.length < total) {
    const base = rooms[randInt(rng, 0, rooms.length - 1)];
    const [dx, dy] = DIRECCIONES[randInt(rng, 0, 3)];
    const x = base.x + dx;
    const y = base.y + dy;

    if (x >= 0 && x < size && y >= 0 && y < size && !ocupadas.has(`${x},${y}`)) {
      rooms.push({ x, y });
      ocupadas.add(`${x},${y}`);
    }
  }
  
  const inicio = rooms[0];
  let jefe = rooms[0];
  let mayor = 0;

  for (const r of rooms) {
    const distancia = Math.abs(r.x - inicio.x) + Math.abs(r.y - inicio.y);
    if (distancia > mayor) {
      mayor = distancia;
      jefe = r;
    }
  }

  return { seed, size, rooms, inicio, jefe };
}