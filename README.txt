# BookLoop – Book Exchange Platform

## Project files
- `index.html` – website structure
- `style.css` – website design and responsive layout
- `script.js` – Open Library API search and book listing features
- `assets/` – optional folder for your own images

## Run in VS Code
1. Extract the BookLoop folder.
2. Open the folder in Visual Studio Code.
3. Install the **Live Server** extension.
4. Open `index.html`.
5. Right-click and select **Open with Live Server**.

## API
This project uses the Open Library Search API:
https://openlibrary.org/search.json?q=harry+potter&limit=10

No API key is required.

## Current limitations
- Search results come from the public Open Library catalogue.
- User-added listings are saved only in the current browser using localStorage.
- This starter project does not yet have accounts, a shared database, or real user-to-user exchange requests. Those can be added with a backend such as Firebase.
