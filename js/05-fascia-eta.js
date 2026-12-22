// Traccia 05 · La fascia d'età

/*
  STEPS
  1. Preparo la funzione trovaFasciaEta(eta);
  2. Elaboro la condizione:
      - se l'età inserita è minore di 0 restituisce "Età non valida";
      - se è minore di 18 restitusce "Minorenne";
      - da 18 a 35 restituisce "Giovane Adulto";
      - da 36 a 60 restituisce "Adulto";
      - altrimenti "Senior".
  3. Stampo in console un esempio per ogni condizione.
*/

// # La funzione
function trovaFasciaEta(eta) {
  if (eta < 0) {
    return "Età non valida";
  } else if (eta < 18) {
    return "Minorenne";
  } else if (eta <= 35) {
    return "Giovane Adulto";
  } else if (eta <= 60) {
    return "Adulto";
  } else {
    return "Senior";
  }
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(trovaFasciaEta(-1));
console.log(trovaFasciaEta(0));
console.log(trovaFasciaEta(17));
console.log(trovaFasciaEta(18));
console.log(trovaFasciaEta(35));
console.log(trovaFasciaEta(36));
console.log(trovaFasciaEta(60));
console.log(trovaFasciaEta(61));