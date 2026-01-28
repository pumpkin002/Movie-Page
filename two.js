import { movies } from "./moviesData.js";

function movieCard(movies) {
    const movieContainer = document.getElementById("moviesCard")
    movieContainer.innerHTML = ""
    movies.forEach(movie => {
        const card = `<div class="card">
    <div class="img">
      <img src="${movie.image || ''}" alt="${movie.title}">
    </div>
        <h3>${movie.title}</h3>
        <p>Genre: ${movie.genre}</p>
        <p>Rating: ${movie.rating}</p>
        <p>Director: ${movie.director}</p>
        </div>`;
        movieContainer.innerHTML += card
    });
}
movieCard(movies)

function topRatedSearch(topMovies) {
    return [...topMovies]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 5)
}

function topMovie(arr) {
    const topRated = topRatedSearch(arr)
    topRated.forEach(top5 => {
        const card = `<div class="card">
    <div class="img">
      <img src="${top5.image || ''}" alt="${top5.title}">
    </div>
        <h3>${top5.title}</h3>
        <p>Genre: ${top5.genre}</p>
        <p>Rating: ${top5.rating}</p>
        <p>Director: ${top5.director}</p>
        </div>`;
        const topContainer = document.getElementById("topRated")
        topContainer.innerHTML += card
    });

}
topMovie(movies)

function getSearch(arr, q) {
    const result = arr.filter((item) => {
        return item.title.includes(q)
    })
    movieCard(result)
    // console.log(q);
    

}


const searchInput = document.querySelector("#search")
searchInput.addEventListener("input", (event) => {
    getSearch(movies, event.target.value);

})

const sortSelect = document.getElementById("sort")

sortSelect.addEventListener("change", (e) => {
    const value = e.target.value
    let sortedMovies = [...movies]

    if (value === "rating") {
        sortedMovies.sort((a, b) => b.rating - a.rating)
    }

    if (value === "title") {
        sortedMovies.sort((a, b) => a.title.localeCompare(b.title))
    }

    if (value === "year") {
        sortedMovies.sort((a, b) => b.release - a.release)
    }

    movieCard(sortedMovies)
})



