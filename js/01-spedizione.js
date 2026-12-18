// Traccia 01 · Lo stato della spedizione

/*
  STEPS
  1. Preparo la funzione trovaStatoSpedizione(codiceNumerico).
  2. Elaboro le condizioni:
      - se il codiceNumerico è strettamente uguale a 1 restituisce "In elaborazione";
      - se il codiceNumerico è strettamente uguale a 2 restituisce "Spedito";
      - se il codiceNumerico è strettamente uguale a 3 restituisce "Consegnato";
      - altrimenti restituisce "Stato sconosciuto".
  3. Stampo in console il risultato della funzione invocata con 1, 2, 3, 4, 0 e '2' per verificare.
*/

// # La funzione
function trovaStatoSpedizione(codiceNumerico) {
  if (codiceNumerico === 1) {
    return "In elaborazione";
  } else if (codiceNumerico === 2) {
    return "Spedito";
  } else if (codiceNumerico === 3) {
    return "Consegnato";
  } else {
    return "Stato sconosciuto";
  }
}

// # Le prove: una riga di console.log per ogni caso
console.log(trovaStatoSpedizione(1));
console.log(trovaStatoSpedizione(2));
console.log(trovaStatoSpedizione(3));
console.log(trovaStatoSpedizione(4));
console.log(trovaStatoSpedizione(0));
console.log(trovaStatoSpedizione("2"));  // Il confronto === controlla anche il tipo, e '2' è una stringa, non un numero.

// Se il codiceNumerico arrivasse da un prompt (che restituisce sempre una stringa), bisognerebbe convertirlo prima in numero con Number().