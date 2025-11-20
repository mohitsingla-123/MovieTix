document.addEventListener('DOMContentLoaded', function() {
    const currentUser = AuthSystem.getCurrentUser();

    if (!currentUser) {
        window.location.href = 'signin.html';
        return;
    }

    const initials = (currentUser.firstName[0] + (currentUser.lastName[0] || 'U')).toUpperCase();
    document.getElementById('profileAvatar').textContent = initials;
    document.getElementById('profileName').textContent = `${currentUser.firstName} ${currentUser.lastName}`;
    document.getElementById('profileEmail').textContent = currentUser.email;

    // Populate personal details
    document.getElementById('detailsEmail').value = currentUser.email;
    document.getElementById('detailsPhone').value = currentUser.phone || '';
    document.getElementById('detailsDOB').value = currentUser.dob || '';

    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));

            this.classList.add('active');
            document.getElementById(this.dataset.tab).classList.add('active');
        });
    });

    // Display bookings
    const user = AuthSystem.getUsers().find(u => u.id === currentUser.id);
    const bookingsList = document.getElementById('bookingsList');

    if (user && user.bookings && user.bookings.length > 0) {
        bookingsList.innerHTML = user.bookings.map(booking => `
            <div class="booking-item">
                <div class="booking-item-header">
                    <div class="booking-item-title">${booking.movie}</div>
                    <div class="booking-item-status">${booking.status}</div>
                </div>
                <div class="booking-item-details">
                    <div class="booking-item-detail"><strong>Theatre:</strong> ${booking.theatre}</div>
                    <div class="booking-item-detail"><strong>Seats:</strong> ${booking.seats.join(', ')}</div>
                    <div class="booking-item-detail"><strong>Amount:</strong> ₹${booking.amount}</div>
                    <div class="booking-item-detail"><strong>Date:</strong> ${new Date(booking.date).toLocaleDateString()}</div>
                </div>
            </div>
        `).join('');
    } else {
        bookingsList.innerHTML = '<p style="text-align: center; color: rgba(255, 255, 255, 0.7);">No bookings yet</p>';
    }

    // Update profile
    document.getElementById('profileForm')?.addEventListener('submit', function(e) {
        e.preventDefault();

        const users = AuthSystem.getUsers();
        const userIndex = users.findIndex(u => u.id === currentUser.id);

        if (userIndex !== -1) {
            users[userIndex].phone = document.getElementById('detailsPhone').value;
            users[userIndex].dob = document.getElementById('detailsDOB').value;
            AuthSystem.saveUsers(users);

            currentUser.phone = users[userIndex].phone;
            currentUser.dob = users[userIndex].dob;
            AuthSystem.setCurrentUser(currentUser);

            alert('Profile updated successfully!');
        }
    });
});
