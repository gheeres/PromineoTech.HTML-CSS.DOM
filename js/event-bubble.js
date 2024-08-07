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


  const div5 = document.getElementById('div-5');
  const div6 = document.getElementById('div-6');

  const nested = document.getElementById('nestedElement');
  nested.addEventListener('mouseover', (e) => {
    console.log(e.currentTarget.id, e.target.id, 'mouseover');
  });

  // div6.addEventListener('mouseover', (e) => {
  //   e.preventDefault();
  //   console.log('[DIV-6] mouseover', e);
  // });
  // div5.addEventListener('mouseover', (e) => {
  //   e.preventDefault();
  //   console.log('[DIV-5] mouseover', e);
  // });
  
  //document.addEventListener('mouseover', (e) => {
  //  console.log('[document] mouseover', e);
  //});

})();