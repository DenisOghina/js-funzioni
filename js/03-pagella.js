// Traccia 03 · Lo scritto vale doppio

/*
   STEPS
  1. Preparo la funzione calcolaMediaPonderata(votoScritto, votoOrale).
  2. Dentro la funzione restituisco la media dei voti (votoScritto + votoScritto + votoOrale) / 3.
  3. Stampo la media con un decimale.
*/

// # La funzione
function calcolaMediaPonderata(votoScritto, votoOrale) {
  return (votoScritto * 2 + votoOrale) / 3;
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(`Media: ${calcolaMediaPonderata(6, 9).toFixed(1)}`);
console.log(`Media: ${calcolaMediaPonderata(9, 6).toFixed(1)}`);
console.log(`Media: ${calcolaMediaPonderata(8, 6).toFixed(1)}`);
console.log(`Media: ${calcolaMediaPonderata(5, 8).toFixed(1)}`);
console.log(`Media: ${calcolaMediaPonderata(10, 10).toFixed(1)}`);