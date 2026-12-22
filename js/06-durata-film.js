// Traccia 06 · La durata del film

/*
  STEPS
  1. Preparo la funzione formattaDurata(minutiTotali). Dentro la funzione preparo le variabili:
      - delle ore e dei minuti facendo il calcolo;
      - paroleOre, con valore di default al plurale.
  2. Elaboro la prima condizione:
      - se ore è uguale a 1, paroleOre diventa singolare;
     Elaboro le altre condizioni in ordine:
      - se ore è uguale a 0, restituisce solo i minuti;
      - se minuti è uguale a 0, restituisce solo le ore;
      - altrimenti restituisce sia le ore sia i minuti.
  3. Stampo in console le prove.
*/

// # La funzione
function formattaDurata(minutiTotali) {
  const ore = Math.floor(minutiTotali / 60);
  const minuti = minutiTotali % 60;
  let paroleOre = "ore";

  if (ore === 1) {
    paroleOre = "ora";
  }

  if (ore === 0) {
    return `${minuti} minuti`;
  } else if (minuti === 0) {
    return `${ore} ${paroleOre}`;
  } else {
    return `${ore} ${paroleOre} e ${minuti} minuti`;
  }
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(formattaDurata(148));
console.log(formattaDurata(95));
console.log(formattaDurata(120));
console.log(formattaDurata(60));
console.log(formattaDurata(45));
console.log(formattaDurata(0));