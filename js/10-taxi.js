// Traccia 10 · Il taxi di notte

/*
  STEPS
  1. Preparo le due funzioni verificaOraNotturna(orario) e calcolaTotaleCorsa(prezzoBase, oraPartenza, oraArrivo).
  2. Dentro verificaOraNotturna(orario):
      - se orario è maggiore o uguale a 0 e minore o uguale a 5, restituisco true;
      - altrimenti restituisco false.
     Dentro calcolaTotaleCorsa(prezzoBase, oraPartenza, oraArrivo):
      - preparo la variabile supplementoNotturno;
      - se verificaOraNotturna(oraPartenza) o verificaOraNotturna(oraArrivo), restituisco prezzoBase + supplementoNotturno;
      - altrimenti restituisco prezzoBase.
  3. Stampo in console le prove.
*/

// # Le funzioni
function verificaOraNotturna(orario) {
  if (orario >= 0 && orario <= 5) {
    return true;
  }
  return false;
}

function calcolaTotaleCorsa(prezzoBase, oraPartenza, oraArrivo) {
  const supplementoNotturno = 5;

  if (verificaOraNotturna(oraPartenza) || verificaOraNotturna(oraArrivo)) {
    return prezzoBase + supplementoNotturno;
  }
  return prezzoBase;
}

// # Le prove: una riga di console.log per ogni caso di "Come verifichi"
console.log(verificaOraNotturna(0));
console.log(verificaOraNotturna(5));
console.log(verificaOraNotturna(6));
console.log(verificaOraNotturna(23));
console.log(calcolaTotaleCorsa(20, 22, 23));
console.log(calcolaTotaleCorsa(20, 23, 1));
console.log(calcolaTotaleCorsa(20, 23, 0));
console.log(calcolaTotaleCorsa(20, 2, 3));
console.log(calcolaTotaleCorsa(20, 5, 6));
console.log(calcolaTotaleCorsa(20, 6, 7));