/**
 * Page-specific interactions for Jobs page
 */
(function() {
  'use strict';
  
  function initJobsFilter() {
    const form = document.querySelector('[data-jobs-filter]');
    const jobsList = document.querySelector('[data-jobs-list]');
    
    if (!form || !jobsList) return;
    
    const jobs = jobsList.querySelectorAll('[data-job]');
    
    form.addEventListener('change', () => {
      const department = form.querySelector('[name="department"]')?.value || 'all';
      const type = form.querySelector('[name="type"]')?.value || 'all';
      const city = form.querySelector('[name="city"]')?.value || 'all';
      
      jobs.forEach((job) => {
        const matchesDept = department === 'all' || job.dataset.department === department;
        const matchesType = type === 'all' || job.dataset.type === type;
        const matchesCity = city === 'all' || job.dataset.city === city;
        
        job.style.display = (matchesDept && matchesType && matchesCity) ? '' : 'none';
      });
    });
  }
  
  function initJobModal() {
    const modal = document.querySelector('[data-job-modal]');
    if (!modal) return;
    
    const titleEl = modal.querySelector('.job-modal__title');
    const form = modal.querySelector('[data-job-form]');
    const successMsg = modal.querySelector('.job-modal__success');
    
    // Open modal
    document.querySelectorAll('[data-job-modal-trigger]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const jobTitle = trigger.dataset.jobTitle || 'Вакансия';
        if (titleEl) titleEl.textContent = `Отклик на: ${jobTitle}`;
        
        modal.hidden = false;
        document.body.classList.add('no-scroll');
        
        if (successMsg) successMsg.hidden = true;
        if (form) form.reset();
      });
    });
    
    // Close modal
    const closeModal = () => {
      modal.hidden = true;
      document.body.classList.remove('no-scroll');
    };
    
    modal.querySelectorAll('[data-job-modal-close]').forEach((el) => {
      el.addEventListener('click', closeModal);
    });
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
    
    // Form submission
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Clear errors
        form.querySelectorAll('.job-modal__error').forEach((el) => {
          el.textContent = '';
        });
        
        let isValid = true;
        const fields = ['name', 'email', 'phone', 'cover'];
        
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
          if (successMsg) successMsg.hidden = false;
          form.reset();
        }
      });
    }
  }
  
  window.CorporateSite?.onReady(() => {
    initJobsFilter();
    initJobModal();
  });
})();
