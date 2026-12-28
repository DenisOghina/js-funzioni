// Traccia 08 · Dal nome al numero del giorno

/*
  STEPS
  1. Preparo la funzione trovaNumeroGiorno(nomeDelGiorno).
  2. Dentro la funzione preparo l'array giorniDellaSettimana, con i nomi dei giorni da Lunedì a Domenica.
     Elaboro il ciclo for:
      - scorro gli elementi dell'array con l'indice i;
      - se nomeDelGiorno corrisponde a un elemento dell'array, restituisco i + 1;
     Dopo il ciclo, se nessun elemento corrisponde, restituisco 0.
  3. Stampo in console le prove.
*/

// # La funzione
function trovaNumeroGiorno(nomeDelGiorno) {
  const giorniDellaSettimana = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"];
  const posizione = giorniDellaSettimana.indexOf(nomeDelGiorno);
  return posizione + 1;

  /*
  for (let i = 0; i < giorniDellaSettimana.length; i++) {
    if (nomeDelGiorno === giorniDellaSettimana[i]) {
      return i + 1;
    }
  }
  return 0
  */
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(trovaNumeroGiorno("Lunedì"));
console.log(trovaNumeroGiorno("Mercoledì"));
console.log(trovaNumeroGiorno("Domenica"));
console.log(trovaNumeroGiorno("lunedì"));
console.log(trovaNumeroGiorno("Lunedi"));
console.log(trovaNumeroGiorno("Pippo"));