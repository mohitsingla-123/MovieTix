const SEAT_PRICE = 250;
const ROWS = 10;
const COLS = 15;
let selectedSeats = [];

function generateSeats() {
    const grid = document.getElementById('seatsGrid');
    grid.innerHTML = '';

    for (let i = 0; i < ROWS * COLS; i++) {
        const seat = document.createElement('div');
        seat.className = 'seat available';
        const randomOccupied = Math.random() < 0.2;
        if (randomOccupied) {
            seat.classList.remove('available');
            seat.classList.add('occupied');
        }

        seat.textContent = String.fromCharCode(65 + Math.floor(i / COLS)) + (i % COLS + 1);
        seat.dataset.seatId = seat.textContent;

        seat.addEventListener('click', function() {
            if (this.classList.contains('occupied')) return;
            this.classList.toggle('selected');
            updateSelection();
        });

        grid.appendChild(seat);
    }
}

function updateSelection() {
    const selected = document.querySelectorAll('.seat.selected');
    selectedSeats = Array.from(selected).map(s => s.dataset.seatId);

    const seatsText = selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None';
    document.getElementById('selectedSeatsText').textContent = seatsText;
    document.getElementById('totalPrice').textContent = '₹' + (selectedSeats.length * SEAT_PRICE);

    const proceedBtn = document.getElementById('proceedBtn');
    proceedBtn.disabled = selectedSeats.length === 0;
}

function proceedToPayment() {
    if (selectedSeats.length === 0) {
        alert('Please select at least one seat');
        return false;
    }

    const booking = BookingSystem.getBooking();
    booking.seats = selectedSeats;
    booking.totalAmount = selectedSeats.length * SEAT_PRICE;
    BookingSystem.setBooking(booking);

    return true;
}

document.addEventListener('DOMContentLoaded', function() {
    const booking = BookingSystem.getBooking();
    if (booking.selectedMovie) {
        document.getElementById('movieName').textContent = `Movie: ${booking.selectedMovie}`;
    }
    if (booking.theatreName) {
        document.getElementById('theatreName').textContent = `Theatre: ${booking.theatreName}`;
    }

    generateSeats();
    updateSelection();
});
