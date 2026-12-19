export function construirQuery(seed, size, rooms) {
  const p = new URLSearchParams({ seed, size, rooms });
  return "?" + p.toString();
}

export function leerParametros(search) {
  const p = new URLSearchParams(search);

  // TU PARTE: devuelve { seed, size, rooms }
  // - seed: p.get("seed"), o "victoria-01" si no viene
  // - size: un número entre 3 y 9, por defecto 7
  // - rooms: un número entre 2 y 20, por defecto 8
  // Pistas: parseInt(valor, 10) da NaN si no es número,
  // y Math.min / Math.max sirven para limitar el rango.
  return {
    seed: p.get("seed") || "victoria-01",
    size: Math.min(Math.max(parseInt(p.get("size"), 10) || 7, 3), 9),
    rooms: Math.min(Math.max(parseInt(p.get("rooms"), 10) || 8, 2), 20)
  };
}