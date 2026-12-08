import { TILE } from "./generator.js";

export function hayCamino(world, desde, hasta) {
    const { grid, width, height } = world;
    const visitado = Array.from({ length: height }, () =>
        Array(width).fill(false)
    );
    const cola = [desde];
    visitado[desde.y][desde.x] = true;

    while (cola.length > 0) {
        const { x, y } = cola.shift();
        if (x === hasta.x && y === hasta.y) return true;

        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nx = x + dx;
            const ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
            if (visitado[ny][nx]) continue;
            if (grid[ny][nx] === TILE.WALL) continue;
            visitado[ny][nx] = true;
            cola.push({ x: nx, y: ny });
        }
    }
    return false;
}