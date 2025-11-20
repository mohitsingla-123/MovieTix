document.addEventListener('DOMContentLoaded', function() {
    const booking = BookingSystem.getBooking();
    const currentUser = AuthSystem.getCurrentUser();

    if (booking.selectedMovie) {
        document.getElementById('paymentMovieName').textContent = booking.selectedMovie;
    }
    if (booking.theatreName) {
        document.getElementById('paymentTheatreName').textContent = booking.theatreName;
    }
    if (booking.seats) {
        document.getElementById('paymentSeats').textContent = booking.seats.join(', ');
        document.getElementById('paymentAmount').textContent = '₹' + booking.totalAmount;
    }

    document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
        radio.addEventListener('change', function() {
            document.getElementById('cardForm').style.display = this.value === 'card' ? 'block' : 'none';
            document.getElementById('upiForm').style.display = this.value === 'upi' ? 'block' : 'none';
        });
    });

    document.getElementById('paymentForm')?.addEventListener('submit', function(e) {
        e.preventDefault();

        const booking = BookingSystem.getBooking();
        const user = AuthSystem.getCurrentUser();

        BookingSystem.saveBooking(user, {
            movie: booking.selectedMovie,
            theatre: booking.theatreName,
            seats: booking.seats,
            amount: booking.totalAmount,
            status: 'confirmed'
        });

        // Store confirmation details
        localStorage.setItem('lastBooking', JSON.stringify({
            movie: booking.selectedMovie,
            theatre: booking.theatreName,
            seats: booking.seats,
            amount: booking.totalAmount,
            date: new Date().toLocaleDateString(),
            time: new Date().toLocaleTimeString()
        }));

        alert('Payment successful! Redirecting to confirmation...');
        window.location.href = 'booking-confirmation.html';
    });
});
