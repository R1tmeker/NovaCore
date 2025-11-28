/**
 * Page-specific interactions for Home page
 */
(function() {
  'use strict';
  
  // Drag-to-scroll for clients logo row
  function initClientsScroll() {
    const row = document.querySelector('.clients-preview__logo-row');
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
    initClientsScroll();
  });
})();
