(function() {
  'use strict'
  feather.replace({ 'aria-hidden': 'true' });

  const quotes = [
    'Never let your best friends get lonely, keep disturbing them.',
    'Sometimes I wish I was an octopus, so I could slap eight people at once.',
    'If Cinderella’s shoe fit perfectly, then why did it fall off?',
    'If you’re hotter than me, then that means I’m cooler than you.',
    'My wallet is like an onion, opening it makes me cry.',
    'My goal this weekend is to move, just enough so people don’t think I’m dead.',
    'Lazy people fact #2347827309018287. You were too lazy to read that number.',
    'Friends buy you food. Best friends eat your food.',
    'Papercut: A tree’s final moment of revenge.',
    'Common sense is like deodorant, those who need it the most never use it.',
    'I don’t need a hair stylist, my pillow gives me a new hairstyle every morning.',
    'Life always offers you a second chance. It’s called tomorrow.',
    'My six pack is protected by a layer of fat.',
    'When nothing is going right, go left.',
  ];


  // ----------------------------------------------------------------------

  /**
   * Generates a random number.
   * @param {Number} max The maximum value to include.
   * @returns The random number
   */
  function random(max) {
    return Math.floor(Math.random() * max);
  }

  /**
   * Create an HTML element from the string.
   * @param {String} html The HTML
   * @returns {HTMLElement} The HTML element.
   */ 
  function createHTMLElement(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    return template.content.firstElementChild;
  }


  const speakButton = document.getElementById('speak');
  const wisdomElement = document.getElementById('wisdom');

  speakButton.addEventListener('click', (e) => {
    const quote = quotes[random(quotes.length)];
    //wisdomElement.innerHTML = `<p>${ quote }</p>`;
    //const p = document.createElement('p');
    //p.innerHTML = `${ quote }`;
    const quoteElement = createHTMLElement(`<p class="text-danger">${ quote }</p>`);
    // wisdomElement.append(quoteElement);
    wisdomElement.insertBefore(quoteElement, wisdomElement.firstChild);
  });

})();