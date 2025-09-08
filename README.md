# Book Finder App

A simple, responsive React application that allows users to search for books using the Open Library Search API. Designed for college students like Alex to quickly find book information including title, author, cover image, publication year, and more.

## Features

- Search books by **title**, **author**, **subject**, or **ISBN**
- View book cover, title, author(s), and first published year
- Direct link to detailed Open Library page for each book
- Responsive and clean UI designed for ease of use
- Loading indicator during data fetch
- No login or authentication required

## Technology Stack

- Frontend: React (with JSX components)
- Styling: Plain CSS (easily replaceable with Tailwind or other frameworks)
- Data Fetching: Open Library Search API (`https://openlibrary.org/search.json`)
- State Management: React built-in `useState` and `useEffect`
- Hosting: Suitable for deployment on platforms like StackBlitz, CodeSandbox, or Netlify

## Getting Started

### Installation

1. Clone the repository:


2. Install dependencies:
npm install

3. Start the development server:
npm start

4. Open your browser and visit `http://localhost:3000` to see the app.

### Usage

- Select the search criterion (title, author, subject, ISBN)
- Enter the search text and submit
- Browse through the listed books and click "More Details" for additional info on Open Library site

## Project Structure
/src
/components
SearchBar.jsx
BookList.jsx
BookCard.jsx
Loader.jsx
App.jsx
index.js
App.css
/public
index.html 

## Notes

- The app uses public Open Library API, so no API keys or authentication needed.
- It fetches data as you search and displays up to API's default limit of results.
- The UI is expandable for pagination, book details modal, theming, etc.
- Favicon and logo can be customized in `public` folder for branding.
- Works out-of-the-box on StackBlitz and CodeSandbox with proper file structure.
- Error handling can be enhanced for network issues or empty inputs.

## License

This project is open source and available under the MIT License.
