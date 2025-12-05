const APIKEY = '04c35731a5ee918f014970082a0088b1';
const IMGPATH = 'https://image.tmdb.org/t/p/w500';

// Get movie ID from URL
function getMovieId() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

async function fetchMovieDetails(id) {
    try {
        const response = await fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${APIKEY}&language=en-US`);
        if (!response.ok) throw new Error('Movie not found');
        const data = await response.json();
        displayMovieDetails(data);
    } catch (error) {
        document.getElementById('movie-title').textContent = 'Movie not found';
    }
}

function displayMovieDetails(movie) {
    document.getElementById('movie-title').textContent = movie.title;
    
    const posterPath = movie.poster_path 
        ? IMGPATH + movie.poster_path 
        : 'https://via.placeholder.com/300x450/333/666?text=No+Image';
    document.getElementById('movie-poster').src = posterPath;
    document.getElementById('movie-poster').alt = movie.title;
    
    document.getElementById('movie-overview').textContent = movie.overview;
    document.getElementById('movie-rating').textContent = movie.vote_average.toFixed(1);
    document.getElementById('movie-rating-poster').textContent = movie.vote_average.toFixed(1);
    document.getElementById('movie-release').textContent = movie.release_date ? movie.release_date.split('-')[0] : 'TBA';
    
    // Runtime (if available)
    if (movie.runtime) {
        const hours = Math.floor(movie.runtime / 60);
        const minutes = movie.runtime % 60;
        document.getElementById('movie-runtime').textContent = `${hours}h ${minutes}m`;
    } else {
        document.getElementById('movie-runtime').textContent = 'TBA';
    }
    
    // Genres
    const genresContainer = document.getElementById('movie-genres');
    if (movie.genres && movie.genres.length > 0) {
        genresContainer.innerHTML = movie.genres.map(genre => 
            `<span class="badge bg-secondary text-white fs-6 px-3 py-2 me-2 mb-2 fw-medium">${genre.name}</span>`
        ).join('');
    } else {
        genresContainer.innerHTML = '<span class="badge bg-secondary text-white fs-6 px-3 py-2">Genre TBA</span>';
    }
}

const movieId = getMovieId();
if (movieId) {
    fetchMovieDetails(movieId);
}
