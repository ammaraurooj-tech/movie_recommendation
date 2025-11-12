# 🎬 CineMatch - Movie Recommendation System

A modern, responsive movie recommendation website with a cinematic UI inspired by Netflix and IMDb, built with pure HTML, CSS, and JavaScript.

## ✨ Features

- **🎯 Personalized Recommendations** - Get movie suggestions based on your preferences
- **🔍 Smart Search** - Search movies by title, genre, director, or description
- **❤️ Favorites System** - Save your favorite movies (stored in localStorage)
- **🌙 Dark Mode** - Toggle between light and dark themes
- **📱 Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- **🎨 Smooth Animations** - Beautiful hover effects, transitions, and scroll animations
- **⭐ Movie Ratings** - View IMDb-style ratings with star displays
- **🎭 Genre Filtering** - Filter movies by genre
- **📊 Sorting Options** - Sort by rating, year, or title
- **🔐 User Authentication** - Login/Signup system (localStorage-based)

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, but recommended)

### Installation

1. **Download or clone the project**
   ```bash
   git clone <repository-url>
   cd "movie recommendation"
   ```

2. **Open the project**
   - Option 1: Simply open `index.html` in your browser
   - Option 2: Use a local server for better experience:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```
   - Then navigate to `http://localhost:8000` in your browser

## 📁 Project Structure

```
movie recommendation/
│
├── index.html              # Home page
├── movie-details.html      # Movie details page
├── recommendations.html    # Recommendations page
├── login.html              # Login/Signup page
├── about.html              # About page
├── style.css               # All styles and animations
├── script.js               # All JavaScript functionality
├── data/
│   └── movies.json         # Movie data (JSON)
└── README.md               # This file
```

## 🎨 Design Features

### Color Palette
- **Navy Blue** (#1a1f3a) - Primary dark color
- **Dark Gray** (#2d3142) - Secondary dark color
- **Crimson Red** (#dc143c) - Accent color
- **Soft White** (#f5f5f5) - Background light color

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Animations
- Smooth fade-in animations
- Hover zoom effects on movie posters
- Scroll-based animations
- Glassmorphism effects
- Smooth transitions throughout

## 📄 Pages

### 1. Home Page (`index.html`)
- Hero section with search bar
- Trending movies section
- Genre filtering
- Search functionality

### 2. Movie Details Page (`movie-details.html`)
- Full movie information
- Add to favorites button
- Watch trailer button
- Similar movies recommendations

### 3. Recommendations Page (`recommendations.html`)
- Personalized movie recommendations
- Advanced filtering and sorting
- Grid layout with hover effects

### 4. Login/Signup Page (`login.html`)
- User authentication
- Form validation
- Password show/hide toggle
- localStorage-based user management

### 5. About Page (`about.html`)
- Information about CineMatch
- Developer contact information
- Feature highlights

## 🛠️ Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling with CSS Variables, Flexbox, Grid
- **JavaScript (ES6+)** - Functionality
- **Google Fonts** - Poppins font family
- **Unsplash** - Placeholder images for movie posters

## 💡 Key Functionality

### Search
- Real-time search filtering
- Searches across title, genre, director, and description
- Debounced for performance

### Favorites
- Add/remove movies from favorites
- Stored in browser localStorage
- Persists across sessions

### Filtering & Sorting
- Filter by genre (All, Action, Drama, Sci-Fi, etc.)
- Sort by rating, year, or title
- Combined filtering and sorting

### Dark Mode
- Toggle between light and dark themes
- Preference saved in localStorage
- Smooth theme transitions

## 🎯 Usage

1. **Browse Movies**: Navigate to the home page to see trending movies
2. **Search**: Use the search bar to find specific movies
3. **Filter**: Click genre buttons to filter movies
4. **View Details**: Click on any movie card to see full details
5. **Add Favorites**: Click the heart icon to add movies to favorites
6. **Get Recommendations**: Visit the recommendations page for personalized suggestions
7. **Create Account**: Sign up to save your preferences

## 🔧 Customization

### Adding More Movies
Edit `data/movies.json` and add new movie objects following this structure:
```json
{
  "id": 13,
  "title": "Movie Title",
  "genre": ["Genre1", "Genre2"],
  "rating": 8.5,
  "year": 2024,
  "description": "Movie description...",
  "poster": "image-url",
  "director": "Director Name",
  "duration": "120 min"
}
```

### Changing Colors
Modify CSS variables in `style.css`:
```css
:root {
    --navy-blue: #1a1f3a;
    --crimson-red: #dc143c;
    /* ... */
}
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🐛 Known Limitations

- Movie data is static (JSON file)
- Authentication is localStorage-based (not secure for production)
- Trailer functionality is a placeholder (links to YouTube search)
- Images use placeholder URLs (replace with actual movie posters)

## 🚀 Future Enhancements

- Backend API integration
- Real movie database (TMDB API)
- User profiles and watch history
- Social features (reviews, ratings)
- Advanced recommendation algorithm
- Movie trailers embedded via YouTube API

## 📝 License

This project is open source and available for educational purposes.

## 👨‍💻 Developer

Created with ❤️ for movie enthusiasts

---

**Note**: This is a frontend-only project. For production use, integrate with a backend API and implement proper authentication.

