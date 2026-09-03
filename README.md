# 🧭 FlavorCompass

> A personalized recipe discovery and meal-planning web application that helps users discover meals based on their preferences, pantry ingredients, and current weather.

---

## 🌟 Overview

**FlavorCompass** is an interactive culinary discovery web application designed to make finding and planning meals easier and more personalized.

Instead of simply browsing recipes, users can answer a personalized quiz based on their cooking time, adventure level, cuisine preferences, meal type, and dietary requirements. FlavorCompass then recommends recipes based on those preferences.

The application also includes pantry management, favorites, meal planning, shopping-list generation, weather-based recipe suggestions, and an interactive culinary assistant called **FlavorBot**.

---

## ✨ Features

### 🧭 Smart Recipe Discovery Quiz

Users can personalize recipe recommendations based on:

- Cooking time
- Adventure level from 1–10
- Cuisine preferences
- Meal type
- Dietary restrictions

The application uses these preferences to filter and rank suitable recipes.

---

### 🍽️ Global Recipe Collection

FlavorCompass contains 50+ handpicked recipes with information including:

- Recipe title
- Description
- Recipe image
- Cooking time
- Cuisine
- Calories
- Protein
- Carbohydrates
- Fat
- Difficulty
- Rating
- Ingredients
- Step-by-step cooking instructions

---

### 🥕 Pantry Management

Users can keep track of ingredients available at home.

The pantry system allows users to:

- Add ingredients
- Remove ingredients
- Mark ingredients as available
- Find recipes based on pantry contents
- View recipe pantry-match percentages

---

### ❤️ Favorites

Users can save recipes to their personal favorites collection.

Favorites are stored using browser `localStorage`, allowing saved recipes to remain available between visits on the same browser.

---

### 📅 Interactive Meal Planner

FlavorCompass includes a weekly meal planner where users can organize recipes into:

- Breakfast
- Lunch
- Dinner

Recipes can be arranged using drag-and-drop interactions.

---

### 🛒 Smart Shopping List

The shopping-list feature helps users determine which ingredients they need for their planned meals.

It compares meal-plan ingredients with pantry items and separates them into:

- 🛒 Items to buy
- ✅ Items already available

---

### 🌤️ Weather Integration

FlavorCompass uses weather information to provide contextual recipe suggestions.

The application can:

- Obtain the user's location through browser geolocation
- Retrieve current weather information
- Display weather conditions
- Recommend recipes based on the weather

Examples include warm meals for cold weather and refreshing recipes for hot weather.

---

### 🤖 FlavorBot

FlavorBot is an interactive culinary assistant built into FlavorCompass.

It can help users with topics such as:

- Recipe recommendations
- Cooking suggestions
- Pantry-based questions
- Dietary preferences
- Quick meal ideas

FlavorBot currently uses **rule-based and keyword-driven responses** based on the application's recipe and pantry data rather than an external large-language-model API.

---

### 🔎 Search

Users can search across the recipe collection using:

- Recipe titles
- Cuisines
- Descriptions
- Ingredients

A `/` keyboard shortcut can be used to open the search interface.

---

### 🔐 User Authentication

FlavorCompass includes a PHP/MySQL authentication system with:

- User registration
- Login
- Logout
- Session management
- Password hashing
- Guest access

The backend uses prepared SQL statements for database queries.

> Authentication was developed and tested locally using XAMPP, PHP, and MySQL.

---

## 🎨 Design

FlavorCompass follows a warm and premium editorial-inspired visual style.

### Visual Identity

The design uses:

- Gold accents
- Ember-inspired accents
- Sage tones
- Cream and parchment-inspired backgrounds
- Elegant serif typography
- Modern sans-serif typography

### User Experience

The interface focuses on:

- Responsive layouts
- Smooth transitions
- Interactive recipe cards
- Drag-and-drop functionality
- Toast notifications
- Mobile-friendly design

---

## 🛠️ Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript
- LocalStorage
- Google Fonts
- Font Awesome

### Backend

- PHP
- MySQL / MariaDB
- Apache

### APIs

- Open-Meteo Weather API

### Development Tools

- XAMPP
- Visual Studio Code
- Git
- GitHub

---

## 📂 Project Structure

```text
Flavorcompass/
│
├── app.js          # JavaScript application logic
├── auth.php        # PHP authentication backend
├── index.html      # Main application interface
├── style.css       # Website styling
├── .gitignore      # Git ignore configuration
└── README.md       # Project documentation
```

---

## 🔐 Security

The project includes several security-related practices:

- Password hashing using bcrypt
- Prepared SQL statements
- Input sanitization
- Session management
- Session ID regeneration after login

### Production Considerations

For production deployment, the application should additionally use:

- Environment variables for sensitive configuration
- HTTPS
- Secure session-cookie settings
- CSRF tokens
- Restricted CORS configuration
- Secure production database credentials

---

## 🚀 Getting Started

### Prerequisites

You will need:

- XAMPP
- PHP 7.4+
- MySQL / MariaDB
- A modern web browser

### 1. Clone the Repository

```bash
git clone https://github.com/javariaarif808/Flavorcompass.git
```

### 2. Move the Project to XAMPP

Place the project inside:

```text
C:\xampp\htdocs\Flavorcompass
```

### 3. Start XAMPP

Open XAMPP Control Panel and start:

```text
Apache
MySQL
```

### 4. Create the Database

Open phpMyAdmin:

```text
http://localhost/phpmyadmin/
```

Create a database named:

```text
flavorcompass
```

The `users` table is created automatically by `auth.php`.

### 5. Configure the Database

The local development configuration in `auth.php` uses:

```text
DB_HOST = localhost
DB_USER = root
DB_PASS = ''
DB_NAME = flavorcompass
```

For production, database credentials should not be hardcoded.

### 6. Run the Application

Open:

```text
http://localhost/Flavorcompass/
```

---

## 📱 Main Views

FlavorCompass includes:

1. 🏠 **Home** — Featured recipes and introduction
2. 🧭 **Quiz** — Personalized recipe questionnaire
3. 🍽️ **Results** — Personalized recipe recommendations
4. ❤️ **Favorites** — Saved recipes
5. 🥕 **Pantry** — Ingredient management
6. 📅 **Planner** — Weekly meal planning

## 📸 Screenshots

<table>
  <tr>
    <td align="center">
      <strong>🏠 Home / Discover</strong><br>
      <img src="screenshots/01-home.png" alt="FlavorCompass Home" width="450">
    </td>
    <td align="center">
      <strong>🧭 Recipe Discovery Quiz</strong><br>
      <img src="screenshots/02-quiz.png" alt="FlavorCompass Quiz" width="450">
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>🍽️ Personalized Matches</strong><br>
      <img src="screenshots/03-matches.png" alt="FlavorCompass Matches" width="450">
    </td>
    <td align="center">
      <strong>🥕 Pantry Management</strong><br>
      <img src="screenshots/04-pantry.png" alt="FlavorCompass Pantry" width="450">
    </td>
  </tr>
  <tr>
    <td align="center">
      <strong>📅 Interactive Meal Planner</strong><br>
      <img src="screenshots/05-planner.png" alt="FlavorCompass Meal Planner" width="450">
    </td>
    <td align="center">
      <strong>🤖 FlavorBot Assistant</strong><br>
      <img src="screenshots/06-flavorbot.png" alt="FlavorCompass FlavorBot" width="450">
    </td>
  </tr>
</table>

---

## 💡 Key Differentiators

| Feature | Benefit |
|---|---|
| 🧭 Adventure Level | Makes recipe discovery more personalized and engaging |
| 🥕 Pantry Matching | Helps users discover meals using ingredients they already have |
| 📅 Drag-and-Drop Planner | Makes weekly meal organization visual and intuitive |
| 🌤️ Weather Recommendations | Connects current weather with recipe discovery |
| 🤖 FlavorBot | Provides interactive culinary assistance |
| 💡 Recommendation Logic | Helps users understand why recipes match their preferences |

---

## 🎯 Target Users

FlavorCompass is designed for:

- Home cooks looking for recipe inspiration
- Food enthusiasts exploring global cuisines
- Busy people looking for quick meal ideas
- Users planning weekly meals
- Users managing dietary preferences
- People looking for personalized food recommendations

---

## 🔮 Future Improvements

Potential future features include:

- User-submitted recipes
- Recipe ratings and reviews
- Social sharing
- Grocery delivery integration
- Meal-preparation timers
- Nutrition tracking
- Recipe scaling
- Collaborative meal planning
- Google authentication
- Apple authentication
- Password recovery

---

## 📚 What I Learned

Developing FlavorCompass provided practical experience with:

- Frontend web development
- JavaScript application logic
- Responsive UI design
- PHP backend development
- MySQL database integration
- User authentication
- Password hashing
- Session management
- LocalStorage
- API integration
- Browser geolocation
- Drag-and-drop interfaces
- Git and GitHub

---

## 👩‍💻 Author

**Javaria Arif**

BS Information Technology Student

GitHub: [@javariaarif808](https://github.com/javariaarif808)

---

## ⭐ Project

**FlavorCompass — Your culinary discovery journey starts here. 🧭🍽️**