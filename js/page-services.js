/**
 * Page-specific interactions for Services page
 */
(function() {
  'use strict';
  
  function initServiceModals() {
    const modal = document.querySelector('[data-service-modal]');
    if (!modal) return;
    
    const titleEl = modal.querySelector('.service-modal__title');
    const descEl = modal.querySelector('.service-modal__description');
    const benefitsList = modal.querySelector('[data-service-modal-benefits]');
    const checklistList = modal.querySelector('[data-service-modal-checklist]');
    
    // Open modal
    document.querySelectorAll('[data-modal-trigger]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const serviceId = trigger.dataset.modalTrigger;
        const card = document.getElementById(serviceId);
        if (!card) return;
        
        const configScript = card.querySelector('.service-card__config');
        if (!configScript) return;
        
        try {
          const config = JSON.parse(configScript.textContent);
          
          if (titleEl) titleEl.textContent = config.title || '';
          if (descEl) descEl.textContent = config.description || '';
          
          if (benefitsList) {
            benefitsList.innerHTML = (config.benefits || [])
              .map(item => `<li>${item}</li>`)
              .join('');
          }
          
          if (checklistList) {
            checklistList.innerHTML = (config.checklist || [])
              .map(item => `<li>${item}</li>`)
              .join('');
          }
          
          modal.hidden = false;
          document.body.classList.add('no-scroll');
        } catch (e) {
          console.error('Failed to parse service config', e);
        }
      });
    });
    
    // Close modal
    const closeModal = () => {
      modal.hidden = true;
      document.body.classList.remove('no-scroll');
    };
    
    modal.querySelectorAll('[data-service-modal-close]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }
  
  window.CorporateSite?.onReady(() => {
    initServiceModals();
  });
})();
