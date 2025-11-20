// Sign In functionality
if (document.getElementById('signinForm')) {
    document.getElementById('signinForm').addEventListener('submit', async function(e) {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        const result = AuthSystem.login(email, password);

        if (result.success) {
            alert('Sign in successful!');
            window.location.href = 'index.html';
        } else {
            document.getElementById('emailError').textContent = result.message;
            document.getElementById('passwordError').textContent = result.message;
        }
    });
}

// Sign Up functionality
if (document.getElementById('signupForm')) {
    document.getElementById('signupForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const email = document.getElementById('signupEmail').value.trim();
        const password = document.getElementById('signupPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
            document.getElementById('passwordError').textContent = 'Passwords do not match';
            return;
        }

        if (password.length < 6) {
            document.getElementById('passwordError').textContent = 'Password must be at least 6 characters';
            return;
        }

        const result = AuthSystem.signup(firstName, lastName, email, password);

        if (result.success) {
            alert('Account created successfully!');
            window.location.href = 'userprofile.html';
        } else {
            document.getElementById('emailError').textContent = result.message;
        }
    });
}
