(function() {
  'use strict'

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

  //const button = document.getElementById('speakButton');
  const button = document.querySelector('#speakButton');
  const container = document.querySelector('.js-wisdom-container');

  button.addEventListener('click', (e) => {
    //let randomQuoteIndex = random(quotes.length);
    //let quote = quotes[randomQuoteIndex];
    let quote = quotes[random(quotes.length)];
    if (quote) {
      //const div = document.createElement('div'); // <div></div>
      ////div.style.color = '#ff0000';
      //div.classList.add('alert');
      //div.classList.add('alert-info');
      //div.role = 'alert';
      //div.innerHTML = quote;

      let div = createHTMLElement(`
        <div class="alert alert-info" role="alert">
          ${ quote }
        </div>
      `);

      // console.log(div);
      
      //document.body.append(div);
      //container.append(div);
      container.insertBefore(div, container.firstElementChild);
    }
  });

  // ----------------------------------------------------------------------

  /**
   * Create an HTML element from the HTML text value.
   * @param {string} html The HTML to create element.
   * @returns {HTMLElement} The created element.
   */
  function createHTMLElement(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    return template.content.firstElementChild;
  }

  /**
   * Generates a random number.
   * @param {Number} max The maximum value to include.
   * @returns The random number
   */
  function random(max) {
    return Math.floor(Math.random() * max);
  }
})();