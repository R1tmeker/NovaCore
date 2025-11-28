/**
 * Page-specific interactions for Clients page
 */
(function() {
  'use strict';
  
  function initClientsMarquee() {
    const row = document.querySelector('.clients-marquee__viewport');
    if (!row) return;
    
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    
    row.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - row.offsetLeft;
      scrollLeft = row.scrollLeft;
      row.style.cursor = 'grabbing';
    });
    
    row.addEventListener('mouseleave', () => {
      isDown = false;
      row.style.cursor = 'grab';
    });
    
    row.addEventListener('mouseup', () => {
      isDown = false;
      row.style.cursor = 'grab';
    });
    
    row.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - row.offsetLeft;
      const walk = (x - startX) * 1.2;
      row.scrollLeft = scrollLeft - walk;
    });
    
    row.style.cursor = 'grab';
  }
  
  window.CorporateSite?.onReady(() => {
    initClientsMarquee();
  });
})();
