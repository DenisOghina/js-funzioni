// Traccia 07 · I giorni del mese

/*
  STEPS
  1. Preparo la funzione contaGiorniDelMese(numeroMese).
  2. Dentro la funzione preparo l'array giorniPerMese, con un valore per ogni mese che indica quanti giorni ha.
     Elaboro la condizione:
      - se il numeroMese è minore di 1 o maggiore di 12, restituisce 0.
     Poi restituisco il valore dell'array alla posizione numeroMese - 1.
  3. Stampo in console le prove.
*/

// # La funzione
function contaGiorniDelMese(numeroMese) {
  const giorniPerMese = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  if (numeroMese < 1 || numeroMese > 12) {
    return 0;
  }
  return giorniPerMese[numeroMese - 1];
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(contaGiorniDelMese(1));
console.log(contaGiorniDelMese(2));
console.log(contaGiorniDelMese(4));
console.log(contaGiorniDelMese(8));
console.log(contaGiorniDelMese(11));
console.log(contaGiorniDelMese(12));
console.log(contaGiorniDelMese(0));
console.log(contaGiorniDelMese(13));