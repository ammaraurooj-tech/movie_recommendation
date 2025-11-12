/* ============================================
   CineMatch - Movie Recommendation System
   JavaScript Functionality
   ============================================ */

// ===== Global Variables =====
let moviesData = [];
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
let currentFilter = 'all';
let currentSort = 'rating-desc';

// ===== Utility Functions =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    initializeTheme();
    initializeNavigation();
    initializeScrollToTop();
    loadMoviesData();
    
    // Page-specific initializations
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    if (currentPage === 'index.html' || currentPage === '') {
        initializeHomePage();
    } else if (currentPage === 'recommendations.html') {
        initializeRecommendationsPage();
    } else if (currentPage === 'movie-details.html') {
        initializeMovieDetailsPage();
    } else if (currentPage === 'login.html') {
        initializeAuthPage();
    } else if (currentPage === 'about.html') {
        initializeAboutPage();
    }
    
    initializeScrollAnimations();
});

// ===== Theme Management =====
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
}

function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

// ===== Navigation =====
function initializeNavigation() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) navMenu.classList.remove('active');
            if (mobileMenuToggle) mobileMenuToggle.classList.remove('active');
        });
    });
    
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            }
        });
    }
}

// ===== Scroll to Top Button =====
function initializeScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (scrollToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });
        
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ===== Load Movies Data =====
async function loadMoviesData() {
    try {
        const response = await fetch('data/movies.json');
        moviesData = await response.json();
        
        // Trigger page-specific loading after data is loaded
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        if (currentPage === 'index.html' || currentPage === '') {
            displayMovies(moviesData, 'moviesGrid');
        } else if (currentPage === 'recommendations.html') {
            displayRecommendations();
        }
    } catch (error) {
        console.error('Error loading movies data:', error);
        // Fallback: use inline data if fetch fails
        moviesData = getFallbackMoviesData();
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        if (currentPage === 'index.html' || currentPage === '') {
            displayMovies(moviesData, 'moviesGrid');
        } else if (currentPage === 'recommendations.html') {
            displayRecommendations();
        }
    }
}

// Fallback data in case JSON file doesn't load
function getFallbackMoviesData() {
    return [
        {
            id: 1,
            title: "Inception",
            genre: ["Sci-Fi", "Thriller", "Action"],
            rating: 8.8,
            year: 2010,
            description: "A skilled thief is given a chance at redemption if he can perform the impossible task of inception: planting an idea in someone's mind.",
            poster: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=600&fit=crop",
            director: "Christopher Nolan",
            duration: "148 min"
        },
        {
            id: 2,
            title: "The Dark Knight",
            genre: ["Action", "Crime", "Drama"],
            rating: 9.0,
            year: 2008,
            description: "Batman faces the Joker, a criminal mastermind who seeks to undermine Batman's influence and create chaos in Gotham City.",
            poster: "https://images.unsplash.com/photo-1534809027769-b00d750d6ebb?w=400&h=600&fit=crop",
            director: "Christopher Nolan",
            duration: "152 min"
        }
    ];
}

// ===== Home Page Functions =====
function initializeHomePage() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', debouncedSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }
    
    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }
    
    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            applyFilters();
        });
    });
}

function handleSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        applyFilters();
        return;
    }
    
    const filteredMovies = moviesData.filter(movie => {
        const titleMatch = movie.title.toLowerCase().includes(searchTerm);
        const genreMatch = movie.genre.some(g => g.toLowerCase().includes(searchTerm));
        const directorMatch = movie.director?.toLowerCase().includes(searchTerm);
        const descriptionMatch = movie.description?.toLowerCase().includes(searchTerm);
        
        return titleMatch || genreMatch || directorMatch || descriptionMatch;
    });
    
    displayMovies(filteredMovies, 'moviesGrid');
}

// Initialize debounced search after handleSearch is defined
debouncedSearch = debounce(handleSearch, 300);

function applyFilters() {
    let filteredMovies = moviesData;
    
    if (currentFilter !== 'all') {
        filteredMovies = moviesData.filter(movie => 
            movie.genre.includes(currentFilter)
        );
    }
    
    displayMovies(filteredMovies, 'moviesGrid');
}

// ===== Display Movies =====
function displayMovies(movies, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (movies.length === 0) {
        container.innerHTML = '<p class="no-results">No movies found. Try adjusting your search or filters.</p>';
        return;
    }
    
    // Sort movies
    const sortedMovies = sortMovies([...movies]);
    
    container.innerHTML = sortedMovies.map(movie => createMovieCard(movie)).join('');
    
    // Add event listeners to movie cards
    attachMovieCardListeners();
}

function createMovieCard(movie) {
    const isFavorite = favorites.includes(movie.id);
    const genres = movie.genre.map(g => `<span class="genre-tag">${g}</span>`).join('');
    const stars = generateStars(movie.rating);
    
    return `
        <div class="movie-card" data-movie-id="${movie.id}">
            <button class="favorite-btn ${isFavorite ? 'active' : ''}" 
                    data-movie-id="${movie.id}" 
                    aria-label="Add to favorites">
                ${isFavorite ? '❤️' : '🤍'}
            </button>
            <div class="movie-poster-container">
                <img src="${movie.poster}" 
                     alt="${movie.title}" 
                     class="movie-poster"
                     loading="lazy"
                     onerror="this.src='https://via.placeholder.com/400x600/2d3142/ffffff?text=No+Image'">
                <div class="movie-card-overlay">
                    <button class="view-details-btn" data-movie-id="${movie.id}">
                        View Details
                    </button>
                </div>
            </div>
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-genres">${genres}</div>
                <div class="movie-rating">
                    <span class="rating-stars">${stars}</span>
                    <span>${movie.rating}/10</span>
                    <span>(${movie.year})</span>
                </div>
            </div>
        </div>
    `;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating / 2);
    const hasHalfStar = (rating / 2) % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return '⭐'.repeat(fullStars) + 
           (hasHalfStar ? '⭐' : '') + 
           '☆'.repeat(emptyStars);
}

function attachMovieCardListeners() {
    // View details buttons
    const viewDetailsBtns = document.querySelectorAll('.view-details-btn');
    viewDetailsBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const movieId = btn.dataset.movieId;
            window.location.href = `movie-details.html?id=${movieId}`;
        });
    });
    
    // Favorite buttons
    const favoriteBtns = document.querySelectorAll('.favorite-btn');
    favoriteBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleFavorite(btn.dataset.movieId, btn);
        });
    });
    
    // Card click to view details
    const movieCards = document.querySelectorAll('.movie-card');
    movieCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.favorite-btn') && !e.target.closest('.view-details-btn')) {
                const movieId = card.dataset.movieId;
                window.location.href = `movie-details.html?id=${movieId}`;
            }
        });
    });
}

// ===== Favorites System =====
function toggleFavorite(movieId, buttonElement) {
    const movieIdNum = parseInt(movieId);
    const index = favorites.indexOf(movieIdNum);
    
    if (index > -1) {
        favorites.splice(index, 1);
        if (buttonElement) {
            buttonElement.classList.remove('active');
            buttonElement.innerHTML = '🤍';
        }
    } else {
        favorites.push(movieIdNum);
        if (buttonElement) {
            buttonElement.classList.add('active');
            buttonElement.innerHTML = '❤️';
        }
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    
    // Show notification
    showNotification(index > -1 ? 'Removed from favorites' : 'Added to favorites');
}

// ===== Recommendations Page =====
function initializeRecommendationsPage() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const sortSelect = document.getElementById('sortSelect');
    
    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            displayRecommendations();
        });
    });
    
    // Sort functionality
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            currentSort = e.target.value;
            displayRecommendations();
        });
    }
}

function displayRecommendations() {
    let recommendedMovies = getRecommendedMovies();
    
    if (currentFilter !== 'all') {
        recommendedMovies = recommendedMovies.filter(movie => 
            movie.genre.includes(currentFilter)
        );
    }
    
    displayMovies(recommendedMovies, 'recommendationsGrid');
}

function getRecommendedMovies() {
    // Get user's favorite genres from favorites
    const favoriteGenres = new Set();
    favorites.forEach(favId => {
        const movie = moviesData.find(m => m.id === favId);
        if (movie) {
            movie.genre.forEach(g => favoriteGenres.add(g));
        }
    });
    
    // If user has favorites, recommend similar movies
    if (favoriteGenres.size > 0) {
        return moviesData.filter(movie => 
            movie.genre.some(g => favoriteGenres.has(g)) && !favorites.includes(movie.id)
        ).slice(0, 12);
    }
    
    // Otherwise, show top-rated movies
    return [...moviesData].sort((a, b) => b.rating - a.rating).slice(0, 12);
}

// ===== Sort Movies =====
function sortMovies(movies) {
    switch (currentSort) {
        case 'rating-desc':
            return movies.sort((a, b) => b.rating - a.rating);
        case 'rating-asc':
            return movies.sort((a, b) => a.rating - b.rating);
        case 'year-desc':
            return movies.sort((a, b) => b.year - a.year);
        case 'year-asc':
            return movies.sort((a, b) => a.year - b.year);
        case 'title-asc':
            return movies.sort((a, b) => a.title.localeCompare(b.title));
        default:
            return movies;
    }
}

// ===== Movie Details Page =====
function initializeMovieDetailsPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const movieId = parseInt(urlParams.get('id'));
    
    if (movieId) {
        displayMovieDetails(movieId);
    } else {
        document.getElementById('movieDetailsContainer').innerHTML = 
            '<p class="error-message">Movie not found. <a href="index.html">Return to home</a></p>';
    }
}

function displayMovieDetails(movieId) {
    const movie = moviesData.find(m => m.id === movieId);
    
    if (!movie) {
        document.getElementById('movieDetailsContainer').innerHTML = 
            '<p class="error-message">Movie not found. <a href="index.html">Return to home</a></p>';
        return;
    }
    
    const isFavorite = favorites.includes(movie.id);
    const genres = movie.genre.map(g => `<span class="genre-tag">${g}</span>`).join('');
    const stars = generateStars(movie.rating);
    
    const movieDetailsHTML = `
        <div class="movie-details-content">
            <div class="movie-details-poster-container">
                <img src="${movie.poster}" 
                     alt="${movie.title}" 
                     class="movie-details-poster"
                     onerror="this.src='https://via.placeholder.com/400x600/2d3142/ffffff?text=No+Image'">
            </div>
            <div class="movie-details-info">
                <h1>${movie.title}</h1>
                <div class="movie-meta">
                    <span>⭐ ${movie.rating}/10</span>
                    <span>📅 ${movie.year}</span>
                    <span>⏱️ ${movie.duration}</span>
                    <span>🎬 ${movie.director}</span>
                </div>
                <div class="movie-genres">${genres}</div>
                <div class="movie-rating">
                    <span class="rating-stars">${stars}</span>
                </div>
                <p class="movie-description">${movie.description}</p>
                <div class="movie-actions">
                    <button class="btn btn-primary favorite-details-btn ${isFavorite ? 'active' : ''}" 
                            data-movie-id="${movie.id}">
                        ${isFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
                    </button>
                    <button class="btn btn-secondary" id="watchTrailerBtn">
                        ▶️ Watch Trailer
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.getElementById('movieDetailsContainer').innerHTML = movieDetailsHTML;
    
    // Add event listeners
    const favoriteBtn = document.querySelector('.favorite-details-btn');
    if (favoriteBtn) {
        favoriteBtn.addEventListener('click', () => {
            toggleFavorite(movie.id, favoriteBtn);
            const isFav = favorites.includes(movie.id);
            favoriteBtn.innerHTML = isFav ? '❤️ Remove from Favorites' : '🤍 Add to Favorites';
            favoriteBtn.classList.toggle('active', isFav);
        });
    }
    
    const watchTrailerBtn = document.getElementById('watchTrailerBtn');
    if (watchTrailerBtn) {
        watchTrailerBtn.addEventListener('click', () => {
            showTrailerModal(movie);
        });
    }
    
    // Display similar movies
    displaySimilarMovies(movie);
}

function displaySimilarMovies(currentMovie) {
    const similarMovies = moviesData
        .filter(m => 
            m.id !== currentMovie.id && 
            m.genre.some(g => currentMovie.genre.includes(g))
        )
        .slice(0, 6);
    
    displayMovies(similarMovies, 'similarMoviesGrid');
}

// ===== Trailer Modal =====
function showTrailerModal(movie) {
    // Create a simple modal (in a real app, you'd embed actual YouTube trailers)
    const modal = document.createElement('div');
    modal.className = 'trailer-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close">×</button>
            <h2>${movie.title} - Trailer</h2>
            <p>Trailer functionality would be implemented here with YouTube iframe or video player.</p>
            <p>For this demo, you can search for "${movie.title} trailer" on YouTube.</p>
            <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(movie.title + ' trailer')}" 
               target="_blank" 
               class="btn btn-primary">
                Watch on YouTube
            </a>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Add styles for modal
    if (!document.getElementById('modal-styles')) {
        const style = document.createElement('style');
        style.id = 'modal-styles';
        style.textContent = `
            .trailer-modal {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.8);
                backdrop-filter: blur(5px);
            }
            .modal-content {
                position: relative;
                background: var(--card-bg);
                padding: 2rem;
                border-radius: 16px;
                max-width: 500px;
                width: 90%;
                z-index: 1;
                text-align: center;
            }
            .modal-close {
                position: absolute;
                top: 1rem;
                right: 1rem;
                background: transparent;
                border: none;
                font-size: 2rem;
                cursor: pointer;
                color: var(--text-primary);
            }
        `;
        document.head.appendChild(style);
    }
    
    // Close modal
    const closeBtn = modal.querySelector('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');
    
    const closeModal = () => {
        modal.remove();
    };
    
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', closeModal);
}

// ===== Authentication Page =====
function initializeAuthPage() {
    const authTabs = document.querySelectorAll('.auth-tab');
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    // Tab switching
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.dataset.tab;
            
            authTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            if (targetTab === 'login') {
                loginForm.classList.remove('hidden');
                signupForm.classList.add('hidden');
            } else {
                loginForm.classList.add('hidden');
                signupForm.classList.remove('hidden');
            }
        });
    });
    
    // Password toggle buttons
    const passwordToggles = document.querySelectorAll('.password-toggle');
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const input = toggle.previousElementSibling;
            if (input.type === 'password') {
                input.type = 'text';
                toggle.innerHTML = '🙈';
            } else {
                input.type = 'password';
                toggle.innerHTML = '👁️';
            }
        });
    });
    
    // Form submissions
    const loginFormElement = document.getElementById('loginFormElement');
    const signupFormElement = document.getElementById('signupFormElement');
    
    if (loginFormElement) {
        loginFormElement.addEventListener('submit', handleLogin);
    }
    
    if (signupFormElement) {
        signupFormElement.addEventListener('submit', handleSignup);
    }
    
    // Real-time validation
    setupFormValidation();
}

function setupFormValidation() {
    // Signup password confirmation validation
    const confirmPassword = document.getElementById('confirmPassword');
    const signupPassword = document.getElementById('signupPassword');
    
    if (confirmPassword && signupPassword) {
        confirmPassword.addEventListener('input', () => {
            validatePasswordMatch();
        });
        
        signupPassword.addEventListener('input', () => {
            validatePasswordMatch();
        });
    }
}

function validatePasswordMatch() {
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const errorElement = document.getElementById('confirmPasswordError');
    
    if (confirmPassword && password !== confirmPassword) {
        errorElement.textContent = 'Passwords do not match';
        return false;
    } else {
        errorElement.textContent = '';
        return true;
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const emailError = document.getElementById('loginEmailError');
    const passwordError = document.getElementById('loginPasswordError');
    
    // Clear previous errors
    emailError.textContent = '';
    passwordError.textContent = '';
    
    // Validation
    let isValid = true;
    
    if (!email) {
        emailError.textContent = 'Email is required';
        isValid = false;
    } else if (!isValidEmail(email)) {
        emailError.textContent = 'Please enter a valid email';
        isValid = false;
    }
    
    if (!password) {
        passwordError.textContent = 'Password is required';
        isValid = false;
    } else if (password.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters';
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Fake authentication (store in localStorage)
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        showNotification('Login successful! Redirecting...');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    } else {
        passwordError.textContent = 'Invalid email or password';
    }
}

function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    const nameError = document.getElementById('signupNameError');
    const emailError = document.getElementById('signupEmailError');
    const passwordError = document.getElementById('signupPasswordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError');
    
    // Clear previous errors
    nameError.textContent = '';
    emailError.textContent = '';
    passwordError.textContent = '';
    confirmPasswordError.textContent = '';
    
    // Validation
    let isValid = true;
    
    if (!name) {
        nameError.textContent = 'Name is required';
        isValid = false;
    }
    
    if (!email) {
        emailError.textContent = 'Email is required';
        isValid = false;
    } else if (!isValidEmail(email)) {
        emailError.textContent = 'Please enter a valid email';
        isValid = false;
    }
    
    if (!password) {
        passwordError.textContent = 'Password is required';
        isValid = false;
    } else if (password.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters';
        isValid = false;
    }
    
    if (!validatePasswordMatch()) {
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Check if user already exists
    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.find(u => u.email === email)) {
        emailError.textContent = 'Email already registered';
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now(),
        name,
        email,
        password // In real app, this would be hashed
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    showNotification('Account created successfully! Redirecting...');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ===== About Page =====
function initializeAboutPage() {
    // Any about page specific functionality
}

// ===== Scroll Animations =====
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements with fade-in-up class
    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });
}

// ===== Notifications =====
function showNotification(message) {
    // Remove existing notification if any
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    
    // Add styles if not already added
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: var(--crimson-red);
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
                z-index: 10001;
                animation: slideInRight 0.3s ease;
            }
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Debounce search for better performance (defined after handleSearch function)
let debouncedSearch;

