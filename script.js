let movies = ["Shrek", "Toy Story", "Interstellar", "Coco", "Avatar","Enredados","Harry Potter","Minions"];

console.log(movies);
console.log(movies[0]);
console.log(movies[2]);
console.log(movies.length);

let moviesImage = [
  "images/shrek.jpg",
  "images/toystory.jpg",
  "images/inter.jpg",
  "images/coco.jpg",
  "images/avatar.jpg",
  "images/enredados.jpg",
  "images/harry.jpg",
  "images/minions.jpg"
];

for (let i = 0; i < movies.length; i++) {
  console.log("Movies " + [i + 1] + ": " + movies[i]);
}

const movieList = document.getElementById("movieList");

const movieCount = document.getElementById("movieCount");



function displayMovies() {
  movieList.innerHTML = "";

  for (let i = 0; i < movies.length; i++) {
    const card = document.createElement("div");

    card.className = "movie-card";

    const img = document.createElement("img");

    img.src = moviesImage[i];

    img.alt = movies[i];

    const title = document.createElement("h3");

    title.textContent = movies[i];

    card.appendChild(img);

    card.appendChild(title);

    movieList.appendChild(card);
  }
  movieCount.textContent = "Movies: " + movies.length;
}

displayMovies();

const btnAdd = document.getElementById("btnAdd");

btnAdd.addEventListener("click", function () {
  const newMovie = prompt("Enter a movie title:");

  if (newMovie !== null && newMovie.trim() !== "") {
    const newImage = prompt("Enter the image path:");

    if (newImage !== null && newImage.trim() !== "") {
      movies.push(newMovie.trim());
      moviesImage.push(newImage.trim());

      displayMovies();
    }
  }
});

const btnRemove = document.getElementById("btnRemove");

btnRemove.addEventListener("click", function () { 

    if (movies.length > 0) { 
        
        movies.pop();

        moviesImage.pop();

        displayMovies();
    }
})

