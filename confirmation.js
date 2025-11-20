document.addEventListener('DOMContentLoaded', function() {
    const booking = JSON.parse(localStorage.getItem('lastBooking') || '{}');

    if (booking.movie) {
        document.getElementById('confMovieName').textContent = booking.movie;
        const movie = MovieDatabase.getMovie(booking.movie);
        if (movie) {
            document.getElementById('confGenre').textContent = movie.genre;
            document.getElementById('confDuration').textContent = movie.duration;
        }
    }

    document.getElementById('confTheatreName').textContent = booking.theatre || '';
    document.getElementById('confSeats').textContent = (booking.seats || []).join(', ');
    document.getElementById('confAmount').textContent = '₹' + (booking.amount || 0);
    document.getElementById('confDate').textContent = booking.date || '';
    document.getElementById('confTime').textContent = booking.time || '';

    const bookingRef = 'MTX-' + new Date().getFullYear() + '-' + String(Math.floor(Math.random() * 100000)).padStart(6, '0');
    document.getElementById('bookingRef').textContent = bookingRef;
});

function downloadTicket() {
    const booking = JSON.parse(localStorage.getItem('lastBooking') || '{}');
    alert(`Ticket downloaded!\n\nMovie: ${booking.movie}\nTheatre: ${booking.theatre}\nSeats: ${booking.seats?.join(', ')}\n\nCheck your downloads folder.`);
}
