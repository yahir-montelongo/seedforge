// Conecta eventos de UI, generador y renderer

import { createRNG, randInt } from "../src/rng.js";

const rng = createRNG("victoria-01");
for (let i = 0; i < 5; i++) {
    console.log(randInt(rng, 1, 100));
}