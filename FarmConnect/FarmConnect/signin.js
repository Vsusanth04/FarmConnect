const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

// Function to set the role based on checkbox selection
function setRole() {
    const roleInput = document.getElementById('role');
    const isFarmerCheckbox = document.getElementById('isFarmer');
    roleInput.value = isFarmerCheckbox.checked ? 'farmer' : 'buyer';
}

// Add event listeners to the buttons to trigger the animation
signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});

signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
});

// Get the sign-in and sign-up forms
const signInForm = document.querySelector('.sign-in-container form');
const signUpForm = document.querySelector('.sign-up-container form');

// Function to handle login/signup and redirection
function handleLoginSignup(event) {
    event.preventDefault();

    // Get the entered email, password, and role
    const email = document.querySelector('.sign-in-container input[type="email"]').value || document.querySelector('.sign-up-container input[type="email"]').value;
    const password = document.querySelector('.sign-in-container input[type="password"]').value || document.querySelector('.sign-up-container input[type="password"]').value;
    const role = document.getElementById('role').value;

    // Logic for login/signup (you'll need to implement this based on your requirements)
    // For example, you might store user data in local storage or send it to a server
    // ...

    if (role === 'farmer') {
        // Redirect to farmer page
        window.location.href = 'farmer.html';
    } else {
        // Redirect to user homepage
        window.location.href = 'index.html';
    }
}

// Add event listeners to both forms
signInForm.addEventListener('submit', handleLoginSignup);
signUpForm.addEventListener('submit', handleLoginSignup);

// Add event listeners to the buttons to set the role
document.getElementById('signIn').addEventListener('click', setRole);
document.getElementById('signUp').addEventListener('click', setRole);

// Add event listener for the "Farmer Sign In" button
const farmerSignInButton = document.getElementById('farmerSignIn');
if (farmerSignInButton) {
    farmerSignInButton.addEventListener('click', () => {
        // Redirect to farmer.html
        window.location.href = 'farmer.html';
    });
}