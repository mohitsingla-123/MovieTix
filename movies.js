// Movies page functionality
let allMovies = MovieDatabase.getAllMovies();

function displayMovies(movies) {
    const grid = document.getElementById('moviesGrid');
    grid.innerHTML = movies.map(movie => `
        <div class="movie-card">
            <div class="movie-poster" style="background-image: url('${movie.poster}');"></div>
            <div class="movie-info">
                <h3 class="movie-title">${movie.name}</h3>
                <div class="movie-genre">${movie.genre.charAt(0).toUpperCase() + movie.genre.slice(1)}</div>
                <div style="margin: 1rem 0; font-size: 0.9rem;">
                    <p>⭐ ${movie.rating}/10</p>
                    <p>Duration: ${movie.duration}</p>
                </div>
                <a href="moviedetail.html?movie=${encodeURIComponent(movie.name)}" class="btn btn-primary" style="width: 100%; margin-top: 1rem; text-align: center;">Book Now</a>
            </div>
        </div>
    `).join('');
}

function filterMovies() {
    const genre = document.getElementById('genreFilter')?.value || '';
    const search = document.getElementById('searchInput')?.value?.toLowerCase() || '';

    let filtered = allMovies;

    if (genre) {
        filtered = filtered.filter(m => m.genre === genre);
    }

    if (search) {
        filtered = filtered.filter(m => m.name.toLowerCase().includes(search));
    }

    displayMovies(filtered);
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('moviesGrid')) {
        displayMovies(allMovies);

        document.getElementById('genreFilter')?.addEventListener('change', filterMovies);
        document.getElementById('searchInput')?.addEventListener('input', filterMovies);
    }
});
