const mazoEspadasASCII = [
  'A♠', '2♠', '3♠', '4♠', '5♠', '6♠', '7♠', '8♠', '9♠', '10♠', 'J♠', 'Q♠', 'K♠'
]; const posicion = (carta) => mazoEspadasASCII.indexOf(carta);
console.log(posicion('5♠'))