// Traccia 11 · Dal function alla freccia

// Il costo di una spedizione: 5 € fissi, 2 € per ogni kg e 10 centesimi per ogni km.

/*
  STEPS (come si passa da function alla freccia)
  1. Preparo la funzione calcolaCostoSpedizione(pesoPacco, distanzaKm) con il metodo arrow function:
      - sostituisco la parola function con const davanti al nome;
      - dopo il nome aggiungo =;
      - dopo la parentesi tonda dei parametri aggiungo la freccia =>;
      - dopo la graffa di chiusura aggiungo il punto e virgola.
  2. Dentro la funzione:
      - se pesoPacco è minore o uguale a 0, restituisco 0;
      - creo la variabile per calcolare il costoPeso: pesoPacco * 2;
      - creo la variabile per calcolare il costoDistanza: distanzaKm * 0.1;
      - restituisco 5 (quota fissa) + costoPeso + costoDistanza.
  3. Stampo in console le prove e spiego i due errori.
*/

// # La arrow function 
const calcolaCostoSpedizione = (pesoPacco, distanzaKm) => {
  if (pesoPacco <= 0) {
    return 0;
  }
  const costoPeso = pesoPacco * 2;
  const costoDistanza = distanzaKm * 0.1;
  return 5 + costoPeso + costoDistanza;
};

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(calcolaCostoSpedizione(3, 100));
console.log(calcolaCostoSpedizione(0.5, 20));
console.log(calcolaCostoSpedizione(0, 50));
console.log(calcolaCostoSpedizione(-2, 10));

/*
- SyntaxError: Identifier 'calcolaCostoSpedizione' has already been declared: const non permette di dichiarare 
due volte lo stesso nome nello stesso ambito. Con entrambe le versioni nel file, il nome calcolaCostoSpedizione risulta 
dichiarato due volte (una con function, una con const). L'errore viene rilevato prima di eseguire il codice, 
per questo la pagina non stampa nulla.

- ReferenceError: Cannot access 'calcolaCostoSpedizione' before initialization: Le funzioni dichiarate con function vengono 
"sollevate" (hoisting): JavaScript le conosce già prima di eseguire il codice, quindi puoi chiamarle sopra la loro dichiarazione.
Le const esistono ma sono inutilizzabili fino alla riga in cui vengono inizializzate. 
Chiamare la arrow function prima di quella riga dà errore.
*/