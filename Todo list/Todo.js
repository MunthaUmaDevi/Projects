// Assuming you have HTML input fields with IDs 'password' and 'confirmPassword'
// and elements to display tick marks with IDs 'passwordTick' and 'confirmPasswordTick'

function validatePassword(password) {
    // Implement your password validation rules here
    // Example: minimum 8 characters, at least one uppercase, one lowercase, one number
    const regex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
    return regex.test(password);
}

document.getElementById('pwd').addEventListener('keyup', function() {
    const password = this.value;
    const passwordTick = document.getElementById('Tick1');
    if (validatePassword(password)) {
        passwordTick.style.display = 'inline'; // Show tick mark
        policymessage.textContent = "";
    } else {
        passwordTick.style.display = 'none'; // Hide tick mark
        console.log(policymessage);
        policymessage.textContent = "Password must be at least 8 characters long and include uppercase, lowercase letters, and a number.";
        policymessage.style.color = "red";
        policymessage.style.display = 'inline';
        if (password.length > 0) { 
            const errorMessage = "Password must be at least 8 characters long and include uppercase, lowercase letters, and a number.";
            
            // Set the error text and color
            policyMessageElement.textContent = errorMessage;
            policyMessageElement.style.color = "red";
            
            // Make the message visible
            policyMessageElement.style.display = 'block'; 
        
        } else {
            // Field is empty: Ensure the message stays hidden
            policyMessageElement.textContent = "";
            policyMessageElement.style.display = 'none';
        }

        
    }
    // Also re-evaluate confirm password if first password changes
    checkConfirmPassword();
});

document.getElementById('confirmpwd').addEventListener('keyup', checkConfirmPassword);
let policymessage = document.getElementById('password-policy-msg');
let confirmmessage = document.getElementById('confirm-msg');

function checkConfirmPassword() {
    const password = document.getElementById('pwd').value;
    const confirmPassword = document.getElementById('confirmpwd').value;
    const confirmPasswordTick = document.getElementById('Tick2');

    if (password === confirmPassword && password !== '') { // Ensure both are not empty
        confirmPasswordTick.style.display = 'inline'; // Show tick mark
        confirmmessage.textContent = "";
    } else {
        confirmPasswordTick.style.display = 'none'; // Hide tick mark
        confirmmessage.textContent = "Passwords do not match.";
        confirmmessage.style.color = "red";
        confirmmessage.style.display = 'inline';
        
    }
}