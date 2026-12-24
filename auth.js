(() => {
  document.querySelectorAll('[data-auth-form]').forEach(group => {
    const status = group.querySelector('[data-auth-status]');
    const action = group.querySelector('[data-auth-action]');

    action.addEventListener('click', () => {
      const invalidControl = Array.from(group.querySelectorAll('input[required]:not(:disabled), select[required]:not(:disabled)'))
        .find(control => !control.checkValidity());

      if (invalidControl) {
        invalidControl.reportValidity();
        return;
      }

      status.textContent = 'This prototype is not connected to authentication. No information was submitted or saved.';
    });

    group.addEventListener('keydown', event => {
      if (event.key === 'Enter' && event.target.matches('input:not([type="radio"])')) {
        event.preventDefault();
        action.click();
      }
    });
  });

  const resetLink = document.querySelector('[data-reset-link]');
  if (resetLink) {
    resetLink.addEventListener('click', () => {
      const status = document.querySelector('[data-auth-status]');
      status.textContent = 'Password reset will be available when authentication is connected.';
    });
  }

  const documentType = document.querySelector('#document-type');
  if (documentType) {
    const identityLabel = document.querySelector('[data-identity-label]');
    const identityInput = document.querySelector('#identity-number');
    const passportFields = document.querySelectorAll('[data-passport-fields]');

    const updateDocumentFields = () => {
      const isPassport = documentType.value === 'passport';
      identityLabel.textContent = isPassport ? 'Passport number' : 'South African ID number';
      identityInput.placeholder = isPassport ? 'Enter a fictional passport number' : 'Enter a fictional ID number';
      identityInput.inputMode = isPassport ? 'text' : 'numeric';
      passportFields.forEach(field => {
        field.hidden = !isPassport;
        const input = field.querySelector('input');
        input.required = isPassport;
      });
    };

    documentType.addEventListener('change', updateDocumentFields);
    updateDocumentFields();
  }

  const accountTypes = document.querySelectorAll('input[name="accountType"]');
  if (accountTypes.length) {
    const staffFields = document.querySelector('[data-staff-fields]');
    const doctorFields = document.querySelectorAll('[data-doctor-fields]');
    const facilityInput = document.querySelector('#facility');
    const professionalInput = document.querySelector('#professional-number');

    const updateAccountFields = () => {
      const accountType = document.querySelector('input[name="accountType"]:checked').value;
      const isStaff = accountType !== 'patient';
      const isDoctor = accountType === 'doctor';
      staffFields.hidden = !isStaff;
      facilityInput.disabled = !isStaff;
      doctorFields.forEach(field => {
        field.hidden = !isDoctor;
      });
      professionalInput.disabled = !isDoctor;
    };

    accountTypes.forEach(input => input.addEventListener('change', updateAccountFields));
    updateAccountFields();
  }
})();
