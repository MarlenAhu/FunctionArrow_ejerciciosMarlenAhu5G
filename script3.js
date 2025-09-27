const mazoEspadasASCII = ['A♠', '2♠', '3♠', '4♠', '5♠', '6♠', '7♠', '8♠', '9♠', '10♠', 'J♠', 'Q♠', 'K♠'];
const paresoimpares = (deck) => {
  return deck.every((card) => {
    if (typeof card === 'string') {
      if (card.startsWith('A') || card.startsWith('J') || card.startsWith('K')) { return false;} 
      else if (card.startsWith('Q')) { return true;}
      const numeroStr = card.substring(0, card.length - 1);
      const numero = parseInt(numeroStr);
      return numero % 2 === 0;
    } else if (typeof card === 'number') {
      return card % 2 === 0;}
      return true;});};
  console.log(paresoimpares(['6♠']));