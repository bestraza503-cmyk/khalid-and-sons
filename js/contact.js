/* Contact + Repair form logic with Web3Forms integration */
(function () {
  'use strict';

  function showError(input, show) {
    const err = document.querySelector(`[data-error-for="${input.id}"]`);
    if (err) err.classList.toggle('show', show);
    input.classList.toggle('error', show);
  }

  function isValidEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function isValidPhone(v) { return /^[+\d][\d\s\-()]{6,}$/.test(v); }

  /* ---------- Contact form (Web3Forms) ---------- */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const submitBtn = document.getElementById('contactSubmitBtn');
    const statusEl = document.getElementById('contactFormStatus');
    let isSubmitting = false;

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const name = document.getElementById('cName');
      const email = document.getElementById('cEmail');
      const phone = document.getElementById('cPhone');
      const subject = document.getElementById('cSubject');
      const message = document.getElementById('cMessage');

      const checks = [
        [name, name.value.trim().length > 1],
        [email, isValidEmail(email.value.trim())],
        [phone, isValidPhone(phone.value.trim())],
        [subject, subject.value.trim().length > 1],
        [message, message.value.trim().length > 1]
      ];

      let valid = true;
      checks.forEach(([input, ok]) => {
        showError(input, !ok);
        if (!ok) valid = false;
      });
      if (!valid) return;

      isSubmitting = true;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      statusEl.textContent = 'Please wait...';
      statusEl.className = 'form-status';

      try {
        const formData = new FormData(contactForm);
        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: json
        });

        const result = await response.json();

        if (response.status === 200 && result.success) {
          statusEl.textContent = '✅ Thank you! Your message has been sent successfully. We will get back to you soon.';
          statusEl.className = 'form-status success';
          contactForm.reset();
        } else {
          statusEl.textContent = '❌ ' + (result.message || 'Something went wrong. Please try again.');
          statusEl.className = 'form-status error';
        }
      } catch (error) {
        console.error(error);
        statusEl.textContent = '❌ Something went wrong. Please try again or contact us on WhatsApp.';
        statusEl.className = 'form-status error';
      } finally {
        isSubmitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }
    });
  }

  /* ---------- Repair form ---------- */
  const repairForm = document.getElementById('repairForm');
  if (repairForm) {
    repairForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('rName');
      const phone = document.getElementById('rPhone');
      const type = document.getElementById('rType');
      const desc = document.getElementById('rDesc');

      const checks = [
        [name, name.value.trim().length > 1],
        [phone, isValidPhone(phone.value.trim())],
        [type, type.value !== ''],
        [desc, desc.value.trim().length > 1]
      ];

      let valid = true;
      checks.forEach(([input, ok]) => {
        showError(input, !ok);
        if (!ok) valid = false;
      });
      if (!valid) return;

      const text =
        `Assalam-o-Alaikum! Repair inquiry from Khalid and Sons website.\n\n` +
        `Name: ${name.value.trim()}\n` +
        `Phone: ${phone.value.trim()}\n` +
        `Product Type: ${type.value}\n` +
        `Problem Description: ${desc.value.trim()}`;

      window.KS.openWA(text);
      repairForm.reset();
    });
  }

  /* NOTE: [data-wa] click handler is now ONLY in main.js to avoid conflicts. */

})();