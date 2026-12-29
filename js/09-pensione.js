// Traccia 09 · Quanto manca alla pensione

/*
  STEPS
  1. Preparo le due funzioni trovaEtaPensione(tipoLavoro) e calcolaAnniAllaPensione(annoNascita, annoCorrente, tipoLavoro).
  2. Dentro la prima funzione: 
      - se tipoLavoro è "ordinario", restituisco 67;
      - se tipoLavoro è "usurante", restituisco 62;
      - altrimenti restituisco 0.
     Dentro la seconda funzione:
      - creo la variabile etaAttuale e calcolo annoCorrente - annoNascita;
      - creo la variabile etaPensione e invoco la funzione trovaEtaPensione(tipoLavoro);
      - se etaAttuale è maggiore o uguale a etaPensione, restituisco 0;
      - altrimenti restituisco etaPensione - etaAttuale. 
  3. Stampo in console le prove.
*/

// # Le funzioni
function trovaEtaPensione(tipoLavoro) {
  if (tipoLavoro === "ordinario") {
    return 67;
  } else if (tipoLavoro === "usurante") {
    return 62;
  } else {
    return 0;
  }
}

function calcolaAnniAllaPensione(annoNascita, annoCorrente, tipoLavoro) {
  const etaAttuale = annoCorrente - annoNascita;
  const etaPensione = trovaEtaPensione(tipoLavoro);

  if (etaAttuale >= etaPensione) {
    return 0;
  } else {
    return etaPensione - etaAttuale;
  }
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(trovaEtaPensione("ordinario"));
console.log(trovaEtaPensione("usurante"));
console.log(calcolaAnniAllaPensione(2000, 2026, "ordinario"));
console.log(calcolaAnniAllaPensione(2000, 2026, "usurante"));
console.log(calcolaAnniAllaPensione(2000, 2027, "ordinario"));
console.log(calcolaAnniAllaPensione(1960, 2026, "ordinario"));
console.log(calcolaAnniAllaPensione(1964, 2026, "usurante"));
console.log(calcolaAnniAllaPensione(1950, 2026, "ordinario"));