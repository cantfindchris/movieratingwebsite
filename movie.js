/*
  Team Contributions - CSIT 337 Midterm Project (movie.js):
  - Esperanza Baquedano: Sample movie data, card rendering, genre/status filtering, & form handling
  - Brevin Kyei-Nimakoh: BASE_URL fix, quickAddMovie button logic, & watchlist add fixes
  - Timothy: TMDB API fetch setup, fallback error handling, & signup popup
  - Angel: Status toggle logic ("Want to Watch" / "Watched") and status tab event listeners
  - Edward: Interactive 1-5 star rating function and poster fallback handling
*/

// https://developer.themoviedb.org/docs/getting-started
const API_KEY = '4ef1ef33c692b1d965b7369b1cbc958e';

// Brevin work starts here
const BASE_URL = 'https://api.themoviedb.org/3/';
// Brevin work ends here

const IMAGE_URL = 'https://image.tmdb.org/t/p/w500';
const movieGrid = document.getElementById('movie-grid');
const trendingGrid = document.getElementById('trending-movies');
var currentStatusFilter = 'want-to-watch';

// Esperanza work starts here
// https://www.w3schools.com/js/js_arrays.asp
// https://www.w3schools.com/js/js_objects.asp
const SAMPLE_MOVIES = [
  {
    id: 'tt3783958',
    title: 'La La Land',
    category: 'Movie',
    genre: 'Drama',
    directorCast: 'Damien Chazelle, Ryan Gosling, Emma Stone',
    year: 2016,
    status: 'watched',
    rating: 5,
    poster: 'https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_SX300.jpg'
  },
  {
    id: 'tt0816692',
    title: 'Interstellar',
    category: 'Movie',
    genre: 'Sci-Fi',
    directorCast: 'Christopher Nolan, Matthew McConaughey, Anne Hathaway',
    year: 2014,
    status: 'watched',
    rating: 5,
    poster: 'https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_SX300.jpg'
  },
  {
    id: 'tt1375666',
    title: 'Inception',
    category: 'Movie',
    genre: 'Sci-Fi',
    directorCast: 'Christopher Nolan, Leonardo DiCaprio',
    year: 2010,
    status: 'watched',
    rating: 5,
    poster: 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg'
  },
  {
    id: 'tt0111161',
    title: 'The Shawshank Redemption',
    category: 'Movie',
    genre: 'Drama',
    directorCast: 'Frank Darabont, Tim Robbins',
    year: 1994,
    status: 'watched',
    rating: 5,
    poster: 'https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_SX300.jpg'
  },
  {
    id: 'tt0468569',
    title: 'The Dark Knight',
    category: 'Movie',
    genre: 'Action',
    directorCast: 'Christopher Nolan, Christian Bale',
    year: 2008,
    status: 'want-to-watch',
    rating: 0,
    poster: 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg'
  },
  {
    id: 'tt4633694',
    title: 'Spider-Man: Into the Spider-Verse',
    category: 'Movie',
    genre: 'Action',
    directorCast: 'Bob Persichetti, Shameik Moore',
    year: 2018,
    status: 'want-to-watch',
    rating: 0,
    poster: 'https://m.media-amazon.com/images/M/MV5BMjMwNDkxMTgzOF5BMl5BanBnXkFtZTgwNTkwNTQ3NjM@._V1_SX300.jpg'
  },
  {
    id: 'tt5052448',
    title: 'Get Out',
    category: 'Movie',
    genre: 'Horror',
    directorCast: 'Jordan Peele, Daniel Kaluuya',
    year: 2017,
    status: 'want-to-watch',
    rating: 0,
    poster: 'https://m.media-amazon.com/images/M/MV5BMjUxMDQwNjcyNl5BMl5BanBnXkFtZTgwNzcwMzc0MTI@._V1_SX300.jpg'
  }
];

<<<<<<< HEAD
// https://www.w3schools.com/js/js_arrays.asp
var movies = SAMPLE_MOVIES.slice();
=======
// https://www.w3schools.com/js/js_api_web_storage.asp
// https://www.w3schools.com/js/js_json_parse.asp
function loadWatchlist() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || SAMPLE_MOVIES.slice();
}

var movies = loadWatchlist();

function saveMovies() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
}
>>>>>>> a3a7e0d77f2151cc88a5b1c9f9c6fd8a4421d6ec
// Esperanza work ends here

// https://www.w3schools.com/js/js_htmldom_nodes.asp
// https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent
function addText(parent, tag, text, className) {
  var element = document.createElement(tag);
  element.textContent = text;
  if (className) {
    element.className = className;
  }
  parent.appendChild(element);
  return element;
}

// Edward work starts here
// https://developer.themoviedb.org/docs/image-basics
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/error_event
function addPoster(parent, poster, title) {
  var image = document.createElement('img');
  image.alt = title + ' movie poster';
  image.className = 'movie-poster';
  image.loading = 'lazy';
  var fallback = 'https://placehold.co/300x450/18181c/ffffff?text=No+Poster';
  image.onerror = function () {
    image.onerror = null;
    image.src = fallback;
  };
  image.src = poster || fallback;
  parent.appendChild(image);
}
// Edward work ends here

// Esperanza work starts here
// https://www.w3schools.com/js/js_htmldom_eventlistener.asp
// https://www.w3schools.com/js/js_loop_for.asp
function displayMovies(movieList) {
  if (!movieGrid) return;

  movieGrid.textContent = '';
  var selectedGenre = document.getElementById('genreFilter').value;

  for (var i = 0; i < movieList.length; i++) {
    var movie = movieList[i];
    var matchesStatus = movie.status === currentStatusFilter;
    var matchesGenre = selectedGenre === 'all' ||
      (movie.genre && movie.genre.toLowerCase().includes(selectedGenre.toLowerCase()));

    if (matchesStatus && matchesGenre) {
      movieGrid.appendChild(createWatchlistCard(movie));
    }
  }

  if (movieGrid.children.length === 0) {
    addText(movieGrid, 'p', 'No movies match your current filter.', 'grid-message');
  }
}

function addMovieTitle(parent, headingTag, movie) {
  var heading = addText(parent, headingTag, '');
  var button = addText(heading, 'button', movie.title, 'movie-details-link');
  button.type = 'button';
  button.addEventListener('click', function () {
    showMovieDetails(movie);
  });
}

async function fetchTmdb(path, params = {}) {
  var query = new URLSearchParams({ api_key: API_KEY, ...params });
  var response = await fetch(BASE_URL + path + '?' + query);
  if (!response.ok) {
    throw new Error('TMDB request failed');
  }
  return response.json();
}

function fetchMovieDetails(id) {
  return fetchTmdb('movie/' + id, { append_to_response: 'credits' });
}

async function findTmdbMovieId(movie) {
  if (movie.category === 'TV Show') return;
  if (movie.tmdbId) return movie.tmdbId;
  if (/^tmdb_\d+$/.test(movie.id)) return movie.id.slice(5);

  var imdbId = [movie.id, movie.title].find(value => /^tt\d+$/i.test(value));
  if (imdbId) {
    var match = await fetchTmdb('find/' + imdbId, { external_source: 'imdb_id' });
    return match.movie_results[0]?.id;
  }

  var params = { query: movie.title, include_adult: 'false' };
  if (/^\d{4}$/.test(movie.year)) params.year = movie.year;

  var results = await fetchTmdb('search/movie', params);
  var title = movie.title.trim().toLowerCase();
  var exactMatch = results.results.find(result =>
    [result.title, result.original_title].some(name => name?.toLowerCase() === title)
  );

  return exactMatch?.id;
}

async function showMovieDetails(movie) {
  var dialog = document.createElement('dialog');
  dialog.className = 'movie-details-dialog';
  dialog.setAttribute('aria-labelledby', 'movie-details-title');

  var close = addText(dialog, 'button', 'Close', 'btn-featured');
  close.type = 'button';
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => dialog.remove());

  var heading = addText(dialog, 'h2', movie.title);
  heading.id = 'movie-details-title';

  var content = addText(dialog, 'div', 'Loading movie details…');
  content.setAttribute('aria-live', 'polite');
  document.body.appendChild(dialog);
  dialog.showModal();

  try {
    var id = await findTmdbMovieId(movie);
    if (!id) {
      content.textContent = 'No matching movie was found on TMDB.';
      return;
    }

    var details = await fetchMovieDetails(id);
    heading.textContent = details.title || movie.title;
    content.textContent = '';

    var directors = (details.credits?.crew || [])
      .filter(person => person.job === 'Director')
      .map(person => person.name);
    var cast = (details.credits?.cast || []).slice(0, 8).map(person => person.name);

    addText(content, 'h3', 'Overview');
    addText(content, 'p', details.overview || 'No overview available.');
    addText(content, 'p', 'Director: ' + (directors.join(', ') || 'Not available'));
    addText(content, 'p', 'Cast: ' + (cast.join(', ') || 'Not available'));
    addText(content, 'p', 'Runtime: ' + (details.runtime ? details.runtime + ' minutes' : 'Not available'));
  } catch (error) {
    content.textContent = 'Could not load movie details from TMDB. Please try again.';
  }
}

function createWatchlistCard(movie) {
  var card = document.createElement('div');
  card.className = 'movie-card';
  addPoster(card, movie.poster, movie.title);

  var body = document.createElement('div');
  body.className = 'movie-card-body';
  addMovieTitle(body, 'h3', movie);
  addText(body, 'p', movie.year + ' • ' + movie.genre + ' (' + movie.category + ')');
  addText(body, 'p', movie.directorCast);

  var status = 'Want to Watch';
  if (movie.status === 'watched') {
    status = 'Watched';
  }
  addText(body, 'p', 'Status: ' + status);

  // Edward work starts here
  var stars = document.createElement('div');
  stars.className = 'stars';
  // https://www.w3schools.com/js/js_let.asp
  for (let i = 1; i <= 5; i++) {
    var star = addText(stars, 'button', '★', 'star');
    star.type = 'button';
    star.setAttribute('aria-label', 'Rate ' + i + ' out of 5');
    if (i <= movie.rating) {
      star.classList.add('filled');
    }
    star.addEventListener('click', function () {
      rateMovie(movie.id, i);
    });
  }
  body.appendChild(stars);
  // Edward work ends here

  // Angel work starts here
  var button = addText(body, 'button', 'Mark as Watched', 'watchlist-button');
  button.type = 'button';
  if (movie.status === 'watched') {
    button.textContent = 'Move to Want to Watch';
  }
  button.addEventListener('click', function () {
    toggleStatus(movie.id);
  });
  // Angel work ends here

  card.appendChild(body);
  return card;
}
// Esperanza work ends here

// Angel work starts here
// https://www.w3schools.com/js/js_loop_for.asp
function toggleStatus(id) {
  for (var i = 0; i < movies.length; i++) {
    if (movies[i].id === id) {
      if (movies[i].status === 'watched') {
        movies[i].status = 'want-to-watch';
      } else {
        movies[i].status = 'watched';
      }
      break;
    }
  }

  displayMovies(movies);
}
// Angel work ends here

// Edward work starts here
// https://www.w3schools.com/js/js_loop_for.asp
function rateMovie(id, stars) {
  for (var i = 0; i < movies.length; i++) {
    if (movies[i].id === id) {
      movies[i].rating = stars;
      movies[i].status = 'watched';
      break;
    }
  }

  displayMovies(movies);
}
// Edward work ends here

// Brevin work starts here
// https://www.w3schools.com/js/js_array_methods.asp
// https://www.w3schools.com/js/js_popup.asp
function addToWatchlist(movie) {
  movies = loadWatchlist();
  for (var i = 0; i < movies.length; i++) {
    if (movies[i].id === movie.id ||
        (movies[i].title.toLowerCase() === movie.title.toLowerCase() &&
         String(movies[i].year) === String(movie.year))) {
      alert(movie.title + ' is already in your watchlist!');
      return false;
    }
  }

  movies.unshift(movie);

  displayMovies(movies);
  alert(movie.title + ' has been added to your watchlist!');
  return true;
}

function quickAddMovie(title, genre, directorCast, year, poster) {
  addToWatchlist({
    id: 'movie_' + Date.now(),
    title: title,
    category: 'Movie',
    genre: genre,
    directorCast: directorCast,
    year: year,
    status: 'want-to-watch',
    rating: 0,
    poster: poster
  });
}
// Brevin work ends here

// Angel work starts here
// https://www.w3schools.com/js/js_htmldom_eventlistener.asp
// https://developer.mozilla.org/en-US/docs/Web/API/Element/classList
var filterTabs = document.querySelectorAll('.filter-tab');
filterTabs.forEach(function (button) {
  button.addEventListener('click', function () {
    filterTabs.forEach(function (tab) {
      tab.classList.remove('active');
    });
    button.classList.add('active');
    currentStatusFilter = button.dataset.status;
    displayMovies(movies);
  });
});
// Angel work ends here

// Esperanza work starts here
if (movieGrid) {
  document.getElementById('genreFilter').addEventListener('change', function () {
    displayMovies(movies);
  });

<<<<<<< HEAD
=======
  // https://www.w3schools.com/js/js_htmldom_eventlistener.asp
  // https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
  var movieForm = document.getElementById('movieForm');
  movieForm.addEventListener('submit', function (event) {
    event.preventDefault();

    var posterInput = document.getElementById('posterUrl');
    var movie = {
      id: 'movie_' + Date.now(),
      title: document.getElementById('movieId').value.trim(),
      category: document.getElementById('category').value,
      genre: document.getElementById('genre').value,
      directorCast: document.getElementById('directorCast').value.trim(),
      year: document.getElementById('year').value,
      status: 'want-to-watch',
      rating: 0,
      poster: posterInput ? posterInput.value.trim() : ''
    };

    if (movie.title && addToWatchlist(movie)) {
      movieForm.reset();
    }
  });
}
>>>>>>> a3a7e0d77f2151cc88a5b1c9f9c6fd8a4421d6ec
// Esperanza work ends here

// Timothy work starts here
// https://www.w3schools.com/js/js_api_fetch.asp
// https://www.w3schools.com/js/js_errors.asp
// https://www.w3schools.com/js/js_async.asp
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function
// https://developer.themoviedb.org/docs/search-and-query-for-details
// https://developer.themoviedb.org/docs/popularity-and-trending
async function loadMovies(search) {
  var heading = document.getElementById('trending-title');
  var limit = 6;
  var url = BASE_URL + 'trending/movie/week?api_key=' + encodeURIComponent(API_KEY);

  heading.textContent = 'Trending This Week';
  if (search) {
    heading.textContent = 'Search Results: ' + search;
    limit = 12;
    url = BASE_URL + 'search/movie?api_key=' + encodeURIComponent(API_KEY) +
      '&query=' + encodeURIComponent(search) + '&include_adult=false';
  }

  trendingGrid.textContent = '';
  if (!API_KEY || API_KEY === 'YOUR_TMDB_API_KEY') {
    addText(trendingGrid, 'p', 'Add your TMDB API key in movie.js to load movies.', 'grid-message');
    return;
  }
  addText(trendingGrid, 'p', 'Loading movies...', 'grid-message');

  try {
    var response = await fetch(url);
    if (!response.ok) {
      throw new Error('TMDB request failed');
    }

    var data = await response.json();
    trendingGrid.textContent = '';
    var count = 0;

    for (var i = 0; i < data.results.length && count < limit; i++) {
      if (!data.results[i].adult) {
        trendingGrid.appendChild(createApiCard(data.results[i]));
        count++;
      }
    }

    if (count === 0) {
      addText(trendingGrid, 'p', 'No movies found.', 'grid-message');
    }
  } catch (error) {
    trendingGrid.textContent = '';
    addText(trendingGrid, 'p', 'Could not load movies. Check your TMDB key or internet connection.', 'grid-message');
    console.error(error);
  }
}
// Timothy work ends here

// https://developer.themoviedb.org/docs/image-basics
// https://www.w3schools.com/js/js_htmldom_nodes.asp
function createApiCard(movie) {
  var card = document.createElement('section');
  card.className = 'featured-movie-card';

  var poster = document.createElement('div');
  poster.className = 'featured-poster';
  var posterURL = '';
  if (movie.poster_path) {
    posterURL = IMAGE_URL + movie.poster_path;
  }
  addPoster(poster, posterURL, movie.title);
  card.appendChild(poster);

  var details = document.createElement('div');
  details.className = 'featured-details';
  addMovieTitle(details, 'h2', { title: movie.title, tmdbId: movie.id });

  var year = 'Unknown year';
  if (movie.release_date) {
    year = movie.release_date.slice(0, 4);
  }
  addText(details, 'p', year);

  var rating = 'Not yet rated';
  if (movie.vote_count > 0) {
    rating = '★ ' + movie.vote_average.toFixed(1) + ' / 10 TMDB';
  }
  addText(details, 'p', rating, 'rating-score');

  var button = addText(details, 'button', '+ Add to Watchlist', 'btn-featured');
  button.type = 'button';
  button.addEventListener('click', function () {
    addApiMovie(movie, button);
  });

  card.appendChild(details);
  return card;
}

// https://developer.themoviedb.org/reference/movie-details
// https://developer.themoviedb.org/docs/append-to-response
async function addApiMovie(movie, button) {
  button.disabled = true;
  button.textContent = 'Adding...';

  try {
    var details = await fetchMovieDetails(movie.id);
    var genres = [];

    for (var i = 0; i < details.genres.length; i++) {
      var genre = details.genres[i].name;
      if (genre === 'Science Fiction') {
        genre = 'Sci-Fi';
      }
      genres.push(genre);
    }

    var names = [];
    var crew = details.credits.crew;
    for (var i = 0; i < crew.length; i++) {
      if (crew[i].job === 'Director') {
        names.push(crew[i].name);
      }
    }

    var cast = details.credits.cast;
    for (var i = 0; i < cast.length && i < 3; i++) {
      names.push(cast[i].name);
    }

    var saved = addToWatchlist({
      id: details.imdb_id || 'tmdb_' + movie.id,
      tmdbId: movie.id,
      title: movie.title,
      category: 'Movie',
      genre: genres.join(', ') || 'Unknown',
      directorCast: names.join(', ') || 'Not available',
      year: (details.release_date || '').slice(0, 4) || 'Unknown',
      status: 'want-to-watch',
      rating: 0,
      poster: movie.poster_path ? IMAGE_URL + movie.poster_path : ''
    });

    if (saved) {
      button.textContent = 'Added to Watchlist';
      return;
    }
  } catch (error) {
    alert('Unable to add this movie. Please try again.');
    console.error(error);
  }

  button.disabled = false;
  button.textContent = '+ Add to Watchlist';
}

// https://www.w3schools.com/js/js_htmldom_eventlistener.asp
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent
if (trendingGrid) {
  var searchInput = document.getElementById('movieSearch');

  document.getElementById('movieSearchForm').addEventListener('submit', function (event) {
    event.preventDefault();
    loadMovies(searchInput.value.trim());
  });

  document.getElementById('clearSearch').addEventListener('click', function () {
    searchInput.value = '';
    loadMovies('');
  });

  loadMovies('');
}

window.addEventListener('pageshow', function () {
  movies = loadWatchlist();
  displayMovies(movies);
});

<<<<<<< HEAD
displayMovies(movies);
loadMovies('');
=======
// Timothy's signup work starts here
var MIN_PASSWORD_LENGTH = 8;

var signupOverlay = document.getElementById('signup-overlay');
var signupForm = document.getElementById('signupForm');
var signupError = document.getElementById('signup-error');

function openSignup() {
  signupForm.reset();
  signupForm.hidden = false;
  signupError.textContent = '';
  signupOverlay.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('signupName').focus();
}

function closeSignup() {
  signupOverlay.hidden = true;
  document.body.style.overflow = '';
}

if (signupOverlay && signupForm) {
  document.getElementById('signup-close').addEventListener('click', closeSignup);

  signupForm.addEventListener('submit', function (event) {
    event.preventDefault();

    var name = document.getElementById('signupName');
    var email = document.getElementById('signupEmail');
    var password = document.getElementById('signupPassword');
    var confirm = document.getElementById('signupConfirm');
    var fields = [name, email, password, confirm];

    fields.forEach(function (field) {
      field.classList.remove('invalid');
    });

    var message = '';
    var badField = null;

    if (name.value.trim() === '') {
      message = 'Please enter your name.';
      badField = name;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      message = 'Please enter a valid email address.';
      badField = email;
    } else if (password.value.length < MIN_PASSWORD_LENGTH) {
      message = 'Password must be longer than 8 characters.';
      badField = password;
    } else if (confirm.value !== password.value) {
      message = 'Passwords do not match.';
      badField = confirm;
    }

    if (badField) {
      signupError.textContent = message;
      badField.classList.add('invalid');
      badField.focus();
      return;
    }

    signupForm.reset();
    closeSignup();
  });

  setTimeout(openSignup, 2600);
}
// Timothy's signup work ends here
>>>>>>> a3a7e0d77f2151cc88a5b1c9f9c6fd8a4421d6ec
