const bookContainer = document.getElementById("bookContainer");
const statusText = document.getElementById("status");
const myBooksContainer = document.getElementById("myBooks");

// Search the Open Library catalogue.
async function searchBooks(queryFromForm) {
  const query = (queryFromForm ?? document.getElementById("searchInput").value).trim();

  if (!query) {
    statusText.textContent = "Please enter a book title or author.";
    return;
  }

  statusText.textContent = "Searching books...";
  bookContainer.innerHTML = "";

  try {
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=12`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("The book service returned an error.");

    const data = await response.json();
    displayBooks(data.docs || []);
    statusText.textContent = `${(data.docs || []).length} result(s) found for “${query}”.`;
  } catch (error) {
    console.error(error);
    statusText.textContent = "Could not load books. Check your internet connection and try again.";
  }
}

document.getElementById("searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  searchBooks();
});

function displayBooks(books) {
  bookContainer.innerHTML = "";

  if (books.length === 0) {
    bookContainer.innerHTML = '<p class="empty-message">No books found. Try another search.</p>';
    return;
  }

  books.forEach((book) => {
    const title = book.title || "Unknown title";
    const author = book.author_name?.[0] || "Unknown author";
    const coverUrl = book.cover_i
      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
      : "https://placehold.co/200x280?text=No+Cover";

    const card = document.createElement("article");
    card.className = "book-card";

    const image = document.createElement("img");
    image.src = coverUrl;
    image.alt = `Cover of ${title}`;
    image.loading = "lazy";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const authorText = document.createElement("p");
    authorText.textContent = `Author: ${author}`;

    const year = document.createElement("p");
    year.textContent = `First published: ${book.first_publish_year || "Unknown"}`;

    const button = document.createElement("button");
    button.type = "button";
    button.textContent = "Exchange information";
    button.addEventListener("click", () => {
      alert("This is a catalogue result, not a community listing. Exchange requests can be made for books listed by users in My Collection.");
    });

    card.append(image, heading, authorText, year, button);
    bookContainer.appendChild(card);
  });
}

// Community listings are stored in this browser using localStorage.
function getMyBooks() {
  try {
    return JSON.parse(localStorage.getItem("bookloopBooks") || "[]");
  } catch {
    return [];
  }
}

document.getElementById("bookForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const newBook = {
    id: Date.now(),
    title: document.getElementById("bookTitle").value.trim(),
    author: document.getElementById("bookAuthor").value.trim(),
    condition: document.getElementById("bookCondition").value,
    owner: document.getElementById("bookOwner").value.trim()
  };

  const books = getMyBooks();
  books.push(newBook);
  localStorage.setItem("bookloopBooks", JSON.stringify(books));

  event.target.reset();
  displayMyBooks();
  alert("Your book has been added to My Collection!");
});

function displayMyBooks() {
  const books = getMyBooks();
  myBooksContainer.innerHTML = "";

  if (books.length === 0) {
    myBooksContainer.innerHTML = '<p class="empty-message">You have not added any books yet.</p>';
    return;
  }

  books.forEach((book) => {
    const card = document.createElement("article");
    card.className = "book-card";

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = `Author: ${book.author}`;

    const condition = document.createElement("p");
    condition.textContent = `Condition: ${book.condition}`;

    const owner = document.createElement("p");
    owner.textContent = `Listed by: ${book.owner}`;

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.textContent = "Remove listing";
    removeButton.addEventListener("click", () => {
      const updatedBooks = getMyBooks().filter((item) => item.id !== book.id);
      localStorage.setItem("bookloopBooks", JSON.stringify(updatedBooks));
      displayMyBooks();
    });

    card.append(title, author, condition, owner, removeButton);
    myBooksContainer.appendChild(card);
  });
}

displayMyBooks();
