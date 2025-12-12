(function() {
  'use strict'

  const events = [ 
    'click', 
    'dblclick', 
    'mousedown', 
    'mouseenter', 
    'mouseleave', 
    'mousemove', 
    'mouseover', 
    'mouseout', 
    'mouseup', 
  ];

  const logTableBody = document.querySelector('#events-log > tbody');
  const canvasElement = document.querySelector('#canvasElement');
  const clearButton = document.querySelector('#clearButton');
  const startButton = document.querySelector('main > div button');

  clearButton.addEventListener('click', (e) => {
    while (logTableBody.firstChild) {
      logTableBody.firstChild.remove();
    }
  });
  startButton.addEventListener('click', (e) => {
    startButton.classList.add('d-none'); // startButton.remove();

    for(let eventName of events) {
      canvasElement.addEventListener(eventName, (e) => {
        // console.log(`${ eventName }`, e);
        let row = createHTMLElement(`
          <tr>
            <td>${ logTableBody.childElementCount + 1 }</td>
            <td>${ e.type }</td>
            <td>{ target: #${ e.target.id || e.target.tagName },
                  currentTarget: #${ e.currentTarget.id || e.currentTarget.tagName } }</td>
          </tr>
        `);
        //console.log(row);
        logTableBody.insertBefore(row, logTableBody.firstElementChild);
      });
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

})();