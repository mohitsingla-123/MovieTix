let selectedCity = 'lucknow';
let selectedDistance = 50;

function displayTheatres() {
    const theatres = TheatreDatabase.getTheatresByCity(selectedCity)
        .filter(t => t.distance <= selectedDistance);

    const grid = document.getElementById('theatresGrid');
    grid.innerHTML = theatres.map(theatre => `
        <div class="theatre-card">
            <div class="theatre-header">
                <div>
                    <div class="theatre-name">${theatre.name}</div>
                    <div style="color: rgba(255, 255, 255, 0.7); margin-top: 0.5rem;">${theatre.city}</div>
                </div>
                <div class="theatre-rating">⭐ ${theatre.rating}</div>
            </div>
            <div class="theatre-distance">📍 ${theatre.distance} km away</div>
            <div class="theatre-details">
                <div class="theatre-detail-item">🎬 ${theatre.screens} Screens</div>
            </div>
            <div class="theatre-facilities">
                ${theatre.facilities.map(f => `<span class="facility-badge">${f}</span>`).join('')}
            </div>
            <div style="margin: 1rem 0;">
                <strong>Show Times:</strong>
                <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.5rem;">
                    ${theatre.showTimes.map(time => `<span style="background: rgba(78, 205, 196, 0.2); padding: 0.25rem 0.75rem; border-radius: 5px; font-size: 0.85rem;">${time}</span>`).join('')}
                </div>
            </div>
            <button class="btn btn-primary" onclick="bookAtTheatre('${theatre.id}', '${theatre.name}')" style="width: 100%; margin-top: 1rem;">Select This Theatre</button>
        </div>
    `).join('');
}

function bookAtTheatre(theatreId, theatreName) {
    const booking = BookingSystem.getBooking();
    booking.theatreId = theatreId;
    booking.theatreName = theatreName;
    BookingSystem.setBooking(booking);

    window.location.href = 'seat-selection.html';
}

document.addEventListener('DOMContentLoaded', function() {
    displayTheatres();

    document.querySelectorAll('.location-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.location-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            selectedCity = this.dataset.city;
            displayTheatres();
        });
    });

    document.getElementById('distanceSlider')?.addEventListener('input', function() {
        selectedDistance = this.value;
        document.getElementById('distanceValue').textContent = this.value;
        displayTheatres();
    });
});
