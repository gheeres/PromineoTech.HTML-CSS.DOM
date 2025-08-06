(function() {
  'use strict'
  feather.replace({ 'aria-hidden': 'true' });

  /**
   * Creates an HTMLElement.
   * @param {String} innerHTML The inner HTML contents.
   * @returns {HTMLElement} The HTMLElement
   */
  function createHTMLElement(innerHTML) {
    const template = document.createElement('template');
    template.innerHTML = innerHTML;
    return template.content.firstElementChild;
  }
  
  const events = [ 
    'click', 
    'mousedown', 
    'mouseenter', 
    'mouseleave', 
    'mousemove', 
    'mouseover', 
    'mouseout', 
    'mouseup', 
  ];

  const startButton = document.querySelector('#buttonCaptureEvents');
  const canvas = document.querySelector('#canvasElement');
  const clearButton = document.querySelector('#buttonClearEvents');
  const eventLog = document.querySelector('table.log-output > tbody');
  // console.log(startButton, canvas, clearButton, eventLog);

  startButton.addEventListener('click', (e) => {
    console.log('Start!');
    events.forEach((event,index) => {
      //console.log(`[${ index }] ${ event }`);
      canvas.addEventListener(event, (e) => {
        //console.log(event);
        let row = createHTMLElement(`
          <tr>
            <td>${ eventLog.childElementCount + 1 }</td>
            <td>${ e.type }</td>
            <td>{ target: ${ e.target.id }, currentTarget: ${ e.currentTarget.id } }</td>
          </tr>
        `);
        eventLog.insertBefore(row, eventLog.firstElementChild);
        clearButton.classList.remove('d-none');
        //console.log(row);
      });
    });
    // startButton.remove();
    startButton.classList.add("disabled");
  });

  clearButton.addEventListener('click', (e) => {
    console.log('Clear Events');
    while (eventLog.firstChild) {
      eventLog.firstChild.remove();
    }
    clearButton.classList.add('d-none');
  });

  //canvas.addEventListener('click', (e) => {
  //  console.log('Click');
  //});
  //canvas.addEventListener('mouseenter', (e) => {
  //  console.log('Mouse: Enter');
  //});

})();