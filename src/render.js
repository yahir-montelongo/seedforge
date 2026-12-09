// Dibuja la matriz en el <canvas>

import { TILE } from "./generator.js";

const COLORS = {
    [TILE.WALL]: "#1a1a2e",
    [TILE.FLOOR]: "#e0e0e0",
    [TILE.START]: "#4caf50",
    [TILE.EXIT]: "#e53935",
    [TILE.TREASURE]: "#ffc107",
};

export function render(canvas, world, tileSize) {
    const ctx = canvas.getContext("2d");
    canvas.width = world.width * tileSize;
    canvas.height = world.height * tileSize;

    for (let y = 0; y < world.height; y++) {
        for (let x = 0; x < world.width; x++) {
            ctx.fillStyle = COLORS[world.grid[y][x]];
            ctx.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);
        }
    }
}