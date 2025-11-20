function displayMovieDetails() {
    const params = new URLSearchParams(window.location.search);
    const movieName = params.get('movie') || localStorage.getItem('selectedMovie');
    const movie = MovieDatabase.getMovie(movieName);

    if (!movie) {
        document.getElementById('movieDetailContainer').innerHTML = '<p>Movie not found</p>';
        return;
    }

    document.getElementById('movieDetailContainer').innerHTML = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 2rem;">
            <div>
                <div style="height: 500px; background-image: url('${movie.poster}'); background-size: cover; background-position: center; border-radius: 15px;"></div>
            </div>
            <div>
                <h1>${movie.name}</h1>
                <p style="color: #4ecdc4; margin: 1rem 0;">${movie.genre.charAt(0).toUpperCase() + movie.genre.slice(1)} • ${movie.duration}</p>
                <p style="margin: 1rem 0;"><strong>⭐ Rating:</strong> ${movie.rating}/10</p>
                <p style="margin: 1rem 0;"><strong>Release Date:</strong> ${movie.releaseDate}</p>
                <p style="margin: 1rem 0;"><strong>Cast:</strong> ${movie.cast}</p>
                <p style="margin: 1rem 0; line-height: 1.6;">${movie.description}</p>
                <button class="btn btn-primary" onclick="selectTheatre('${movie.name}')" style="width: 100%; margin-top: 2rem; padding: 1rem;">Select Theatre & Book</button>
            </div>
        </div>
    `;

    localStorage.setItem('selectedMovie', movie.name);
}

function selectTheatre(movieName) {
    const currentUser = AuthSystem.getCurrentUser();
    if (!currentUser) {
        alert('Please sign in to book tickets');
        window.location.href = 'signin.html';
        return;
    }

    localStorage.setItem('selectedMovie', movieName);
    window.location.href = 'nearby-theatres.html';
}

document.addEventListener('DOMContentLoaded', displayMovieDetails);
