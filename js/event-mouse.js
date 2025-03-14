(function() {
  'use strict'
  feather.replace({ 'aria-hidden': 'true' });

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

  // const divBetter = createHTMLElement(`
  // <div class="btn">
  //   <ul class="unstyled">
  //     <li>Test</li>
  //   </ul>
  // </div>`);
  // const jQueryDiv = $(`<div class="btn">
  //   <ul class="unstyled">
  //     <li>Test</li>
  //   </ul>
  // </div>`);
  // 
  // const div = document.createElement('div');
  // div.className = "btn";
  // const ul = document.createElement('ul');
  // ul.className = "unstyled";
  // div.appendChild(ul);
  // const li = document.createElement('li');
  // li.innerText = "Test";
  // ul.appendChild(li);

  const buttonCaptureEvents = document.querySelector('#buttonCaptureEvents');
  const canvasElement = document.querySelector('#canvasElement'); 
  const eventsTableBody = document.querySelector('#eventsTable');
  const buttonClearEvents = document.querySelector('#buttonClearEvents');

  buttonCaptureEvents.addEventListener('click', (e) => {
    //canvasElement.addEventListener('click', (e) => {
    //});
    //canvasElement.addEventListener('mousedown', (e) => {
    //});
    events.forEach((eventName) => {
      canvasElement.addEventListener(eventName, (e) => {
        const row = createHTMLElement(
          `<tr>
            <td>${ eventsTableBody.childElementCount + 1 }</td>
            <td>${ e.type }</td>
            <td>{ target: #${ e.target.id || e.target.tagName }
                  currentTarget: #${ e.currentTarget.id || e.currentTarget.tagName } 
                }</td>
           </tr>`
        );
        eventsTableBody.insertBefore(row, eventsTableBody.firstElementChild);
      });
    });

    buttonCaptureEvents.remove();
  });

  buttonClearEvents.addEventListener('click', (e) => {
    while(eventsTableBody.firstChild) {
      eventsTableBody.removeChild(eventsTableBody.firstChild);
    }
  });

  /**
   * Creates an HTMLElement from the specified string.
   * @param {String} innerHTML The inner HTML contents.
   * @returns An HTML Element
   */
  function createHTMLElement(innerHTML) {
    const template = document.createElement('template');
    template.innerHTML = innerHTML;
    return template.content.firstElementChild;
  }
})();