const theTime = new Date();
document.querySelector('#year').textContent = theTime.getFullYear();

// FORM VALIDATION WITH VISUAL INDICATORS
const form = document.querySelector('.myForm');
const inputs = form.querySelectorAll('input[required], select[required]');
const radioGroups = form.querySelectorAll('input[type="radio"]');

// Add asterisks to required field labels
inputs.forEach(input => {
    const label = input.closest('label');
    if (label && !label.querySelector('.required-indicator')) {
        const asterisk = document.createElement('span');
        asterisk.className = 'required-indicator';
        asterisk.textContent = ' *';
        asterisk.style.color = 'red';
        asterisk.style.fontWeight = 'bold';
        label.insertBefore(asterisk, label.firstChild);
    }
});

// Function to validate individual field
function validateField(input) {
    if (input.type === 'radio') {
        // Check if any radio in the group is selected
        const radioName = input.name;
        const radioGroup = form.querySelectorAll(`input[name="${radioName}"]`);
        const isChecked = Array.from(radioGroup).some(radio => radio.checked);
        
        radioGroup.forEach(radio => {
            const label = radio.closest('label');
            if (isChecked) {
                label.classList.remove('invalid');
                label.classList.add('valid');
            } else {
                label.classList.remove('valid');
                label.classList.add('invalid');
            }
        });
    } else {
        // For text, email, password, select, etc.
        if (input.validity.valid && input.value.trim() !== '') {
            input.classList.remove('invalid');
            input.classList.add('valid');
        } else if (input.value.trim() === '') {
            input.classList.remove('valid', 'invalid');
        } else {
            input.classList.remove('valid');
            input.classList.add('invalid');
        }
    }
}

// Add real-time validation on blur (when user leaves field)
inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => validateField(input));
});

// Add validation for radio buttons
radioGroups.forEach(radio => {
    radio.addEventListener('change', () => validateField(radio));
});

// Validate select dropdown
const selectElement = form.querySelector('select[name="previous-school"]');
if (selectElement) {
    // Add asterisk
    const selectLabel = selectElement.closest('label');
    if (selectLabel && !selectLabel.querySelector('.required-indicator')) {
        const asterisk = document.createElement('span');
        asterisk.className = 'required-indicator';
        asterisk.textContent = ' *';
        asterisk.style.color = 'red';
        asterisk.style.fontWeight = 'bold';
        selectLabel.insertBefore(asterisk, selectLabel.firstChild);
    }
    
    selectElement.addEventListener('change', () => validateField(selectElement));
    selectElement.addEventListener('blur', () => validateField(selectElement));
}

// Add asterisk for radio group (Communication Preferences)
const commPrefHeading = Array.from(form.querySelectorAll('h3')).find(h3 => 
    h3.textContent.includes('Communication Preferences')
);
if (commPrefHeading && !commPrefHeading.querySelector('.required-indicator')) {
    const asterisk = document.createElement('span');
    asterisk.className = 'required-indicator';
    asterisk.textContent = ' *';
    asterisk.style.color = 'red';
    asterisk.style.fontWeight = 'bold';
    commPrefHeading.appendChild(asterisk);
}

// Form submission validation
form.addEventListener('submit', (e) => {
    let isValid = true;
    
    // Validate all required inputs
    inputs.forEach(input => {
        validateField(input);
        if (!input.validity.valid || input.value.trim() === '') {
            isValid = false;
        }
    });
    
    // Validate radio group (communication preference)
    const commRadios = form.querySelectorAll('input[name="contact-method"]');
    const isRadioChecked = Array.from(commRadios).some(radio => radio.checked);
    if (!isRadioChecked) {
        isValid = false;
        commRadios.forEach(radio => {
            radio.closest('label').classList.add('invalid');
        });
    }
    
    // Validate select
    if (selectElement && selectElement.value === '') {
        isValid = false;
        validateField(selectElement);
    }
    
    if (!isValid) {
        e.preventDefault();
        alert('Please fill out all required fields correctly.');
    }
});