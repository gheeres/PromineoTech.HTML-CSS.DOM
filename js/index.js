(function() {
  'use strict'
  feather.replace({ 'aria-hidden': 'true' });

  const table = document.getElementById('comments');
  const button = document.querySelector('.js-saysomething-button');
  const email = document.querySelector('#email');
  const comment = document.querySelector('#comment');

  button.addEventListener('click', (e) => {
    const emailValue = email.value;
    const commentValue = comment.value;

    console.log(`[ADD] email=${ emailValue },comment=${ commentValue }`);
    
    let row = `<tr>
                 <td>${ emailValue }</td>
                 <td>${ commentValue }</td>
                 <td><div class="btn btn-danger">X</div></td>
               </tr>`;
    table.querySelector('tbody').append(createHTMLElement(row));
  });

  table.addEventListener('click', (e) => {
    const row = e.target.closest('tr');
    if (row) {
      row.remove();
    }
  });

  /**
   * From the HTML/text, generates the HTMLElement object.
   * @param {string} html The raw HTML to render / create.
   * @returns {HTMLElement} The HTMLElement object
   */
  function createHTMLElement(html) {
    const el = document.createElement('template');
    el.innerHTML = html;
    return el.content.firstElementChild;
  }  
})();
// IIFE - Immediately Invoked Function Expression