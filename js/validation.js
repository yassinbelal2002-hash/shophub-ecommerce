document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('bookingForm');
    const inputs = form ? form.querySelectorAll('.form-control[required]') : [];
    const successState = document.getElementById('successState');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                showError(input);
            } else {
                removeError(input);
                
                // Specific email validation basic check
                if(input.type === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if(!emailRegex.test(input.value.trim())) {
                        isValid = false;
                        showError(input, "Please enter a valid email");
                    }
                }
            }
        });

        if (isValid) {
            // Fake submission logic
            form.style.display = 'none';
            successState.style.display = 'block';
        }
    });

    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.value.trim()) {
                removeError(input);
            }
        });
    });

    function showError(input, message = "This field is required") {
        input.classList.add('error');
        const errorMsg = input.nextElementSibling;
        if(errorMsg && errorMsg.classList.contains('error-msg')) {
            errorMsg.textContent = message;
            errorMsg.classList.add('visible');
        }
    }

    function removeError(input) {
        input.classList.remove('error');
        const errorMsg = input.nextElementSibling;
        if(errorMsg && errorMsg.classList.contains('error-msg')) {
            errorMsg.classList.remove('visible');
        }
    }
});
