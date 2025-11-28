/**
 * Page-specific interactions for Contacts page
 */
(function() {
  'use strict';
  
  function initFeedbackForm() {
    const form = document.querySelector('[data-feedback-form]');
    if (!form) return;
    
    const successMsg = form.querySelector('.feedback-form__success');
    
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Clear previous errors
      form.querySelectorAll('.feedback-form__error').forEach((el) => {
        el.textContent = '';
      });
      
      // Basic validation
      let isValid = true;
      const fields = ['name', 'email', 'phone', 'message'];
      
      fields.forEach((name) => {
        const input = form.querySelector(`[name="${name}"]`);
        const error = form.querySelector(`[data-field-error="${name}"]`);
        
        if (!input || !input.value.trim()) {
          if (error) error.textContent = 'Это поле обязательно';
          isValid = false;
        } else if (name === 'email' && !input.value.includes('@')) {
          if (error) error.textContent = 'Введите корректный email';
          isValid = false;
        }
      });
      
      if (isValid) {
        // Simulate form submission
        if (successMsg) {
          successMsg.hidden = false;
          form.reset();
        }
      }
    });
  }
  
  function initMapTrigger() {
    const trigger = document.querySelector('[data-map-trigger]');
    if (!trigger) return;
    
    trigger.addEventListener('click', () => {
      // In production, this would load an actual map
      const wrapper = trigger.parentElement;
      if (wrapper) {
        wrapper.innerHTML = `
          <div style="
            width: 100%;
            aspect-ratio: 16/9;
            background: var(--color-surface);
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--color-muted);
            border-radius: var(--radius-l);
          ">
            <p>Карта загружается...</p>
          </div>
        `;
      }
    });
  }
  
  window.CorporateSite?.onReady(() => {
    initFeedbackForm();
    initMapTrigger();
  });
})();
