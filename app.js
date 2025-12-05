// const APIURL = "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=04c35731a5ee918f014970082a0088b1&page=1";
// const IMGPATH = "https://image.tmdb.org/t/p/w1280";
// const SEARCHAPI = "https://api.themoviedb.org/3/search/movie?&api_key=04c35731a5ee918f014970082a0088b1&query=";

// const movieBox = document.querySelector("#movie-box");
// const searchInput = document.querySelector("#search");

// // Function to fetch movies from API
// const getMovies = async (url) => {
//     const response = await fetch(url);
//     const data = await response.json();
//     showMovies(data);
// };

// // Function to display movies
// const showMovies = (data) => {
//     movieBox.innerHTML = "";
//     data.results.forEach((result) => {
//         const imagePath = result.poster_path === null ? "img/image-missing.jpg" : IMGPATH + result.poster_path;
//         const box = document.createElement("div");
//         box.classList.add("box");
//         box.innerHTML = `
//             <img style="width:100%" src="${imagePath}" alt="${result.original_title}" />
//             <div class="overlay">
//                 <div class="title"> 
//                     <h3>${result.original_title}</h3>
//                     <span>${result.vote_average}</span>
//                 </div>
//                 <h3>Overview:</h3>
//                 <p>${result.overview}</p>
//             </div>
//         `;
//         movieBox.appendChild(box);
//     });
// };

// // Initial load
// getMovies(APIURL);

// // Event listener for search input
// searchInput.addEventListener("keyup", function (event) {
//     const query = event.target.value.trim();
//     if (query !== "") {
//         getMovies(SEARCHAPI + query);
//         searchInput.style.backgroundColor = 'yellow';
//     } else {
//         getMovies(APIURL);
//         searchInput.style.backgroundColor = 'white';
//     }
// });
const APIURL = "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=04c35731a5ee918f014970082a0088b1&page=1";
const IMGPATH = "https://image.tmdb.org/t/p/w1280";
const SEARCHAPI = "https://api.themoviedb.org/3/search/movie?&api_key=04c35731a5ee918f014970082a0088b1&query=";

const movieBox = document.querySelector("#movie-box");
const searchInput = document.querySelector("#search");

// Function to fetch movies from API
const getMovies = async (url) => {
    const response = await fetch(url);
    const data = await response.json();
    showMovies(data);
};

// Function to display movies (UPDATED for movie.html navigation)
const showMovies = (data) => {
    movieBox.innerHTML = "";
    data.results.forEach((result) => {
        const imagePath = result.poster_path === null ? "https://via.placeholder.com/300x450/333/666?text=No+Image" : IMGPATH + result.poster_path;
        const box = document.createElement("div");
        box.classList.add("col-lg-3", "col-md-4", "col-sm-6", "mb-4");
        box.innerHTML = `
            <a href="movie.html?id=${result.id}" class="movie-link text-decoration-none">
                <div class="movie-card h-100">
                    <img style="width:100%; height: 70%; object-fit: cover;" src="${imagePath}" alt="${result.original_title}" />
                    <div class="overlay">
                        <div class="title d-flex justify-content-between align-items-center mb-2"> 
                            <h5 class="m-0 fw-bold text-warning">${result.original_title}</h5>
                            <span class="badge bg-warning text-dark px-2 py-1 fw-bold">${result.vote_average}</span>
                        </div>
                        <h6 class="text-white mb-2 fw-semibold">Overview:</h6>
                        <p class="m-0 text-light small">${result.overview.substring(0, 120)}...</p>
                    </div>
                </div>
            </a>
        `;
        movieBox.appendChild(box);
    });
};

// Initial load
getMovies(APIURL);

// Event listener for search input (YOUR EXACT CODE)
searchInput.addEventListener("keyup", function (event) {
    const query = event.target.value.trim();
    if (query !== "") {
        getMovies(SEARCHAPI + query);
        searchInput.style.backgroundColor = 'yellow';
    } else {
        getMovies(APIURL);
        searchInput.style.backgroundColor = 'white';
    }
});
