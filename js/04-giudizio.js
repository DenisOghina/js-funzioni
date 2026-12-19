// Traccia 04 · Dal voto al giudizio

/*
  STEPS
  1. Preparo la funzione trovaGiudizio(voto).
  2. Elaboro la condizione:
      - se il voto è minore di 1 o maggiore di 10, restituisce "Voto non valido";
      - se è sotto il 5, restituisce "Gravemente insufficiente";
      - da 5 a sotto il 6, restituisce "Insufficiente";
      - da 6 a sotto il 7, restituisce "Sufficiente";
      - da 7 a sotto l'8, restituisce "Buono";
      - altrimenti da 8 in su restituisce "Ottimo".
     Aggiungo la funzione della traccia 3.
  3. Stampo in console un esempio per ogni condizione e una prova con la funzione della traccia 3.
*/

// # La funzione
function trovaGiudizio(voto) {
  if (voto < 1 || voto > 10) {
    return "Voto non valido";
  } else if (voto < 5) {
    return "Gravemente insufficiente";
  } else if (voto < 6) {
    return "Insufficiente";
  } else if (voto < 7) {
    return "Sufficiente";
  } else if (voto < 8) {
    return "Buono";
  } else {
    return "Ottimo";
  }
}

function calcolaMediaPonderata(votoScritto, votoOrale) {
  return (votoScritto * 2 + votoOrale) / 3;
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(trovaGiudizio(0));
console.log(trovaGiudizio(3));
console.log(trovaGiudizio(5.5));
console.log(trovaGiudizio(6.5));
console.log(trovaGiudizio(7));
console.log(trovaGiudizio(10));
console.log(trovaGiudizio(calcolaMediaPonderata(6, 9)));