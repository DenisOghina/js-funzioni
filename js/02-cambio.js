// Traccia 02 · Il cambio in aeroporto

/*
  STEPS
  1. Preparo la funzione calcolaDollariRicevuti(importoInEuro, tassoCambio, commissione).
  2. Elaboro la condizione:
      - se l'importoInEuro è minore o uguale della commissione restituisce 0.
     Fuori dalla condizione ma dentro la funzione:
      - restituisco il calcolo (importoInEuro - commissione) * tassoCambio.
  3. Stampo in console invocando la funzione con due decimali.
*/

// # La funzione
function calcolaDollariRicevuti(importoInEuro, tassoCambio, commissione) {
  if (importoInEuro <= commissione) {
    return 0;
  }
  return (importoInEuro - commissione) * tassoCambio;
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log("100 € diventano " + calcolaDollariRicevuti(100, 1.08, 5).toFixed(2) + " $");
console.log("250 € diventano " + calcolaDollariRicevuti(250, 1.08, 5).toFixed(2) + " $");
console.log("100 € diventano " + calcolaDollariRicevuti(100, 1.12, 0).toFixed(2) + " $");
console.log("3 € diventano " + calcolaDollariRicevuti(3, 1.08, 5).toFixed(2) + " $");

console.log("100 € diventano " + calcolaDollariRicevuti(100, 5, 1.08).toFixed(2) + " $");
// Esce 494.60 perché gli argomenti vengono assegnati ai parametri in base alla posizione.
// Scambiando tasso e commissione, la funzione usa 5 come tasso di cambio e 1.08 come commissione.
// Non c'è errore perché sono entrambi numeri validi, ma il risultato non ha senso.