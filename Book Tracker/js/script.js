// Reading Tracker
// script.js
// k.burke

// get the book form info
const bookForm = document.getElementById("book-form");

// book title input
const bookTitleInput = document.getElementById("book-title");

// author input
const bookAuthorInput = document.getElementById("book-author");

// reading status
const readingStatusInput = document.getElementById("reading-status");

// reading list heading
const readingListHeading = document.getElementById("reading-list-heading");

// currently reading list container
const currentlyReadingList = document.getElementById("currently-reading-list");

// read book container
const readList = document.getElementById("read-list");

// TBR container
const tbrList = document.getElementById("to-be-read-list");

// store all books
const books = [];

// listen for book form submissions
bookForm.addEventListener("submit", function (event) {

    // stops page from refreshing
    event.preventDefault();

    // get book title
    const bookTitle = bookTitleInput.value.trim();

    // get author
    const bookAuthor = bookAuthorInput.value.trim();

    // reading status
    const readingStatus = readingStatusInput.value;

    // creat book object
    const book = {
        title: bookTitle,
        author: bookAuthor,
        status: readingStatus
    };

    // adds book to reading list and displays
    books.push(book);
    displayBooks();

    // prints reading listing and total number of books
    console.log(books);
    console.log("Total Books: " + books.length);

    // resets entry form
    bookForm.reset();

});

// displaying books to reading list
function displayBooks() {

    // filter currently reading books
    const currentlyReadingBooks = books.filter(function (book) {
        return book.status === "currently-reading";
    });

    // filter read books
    const readBooks = books.filter(function (book) {
        return book.status === "read";
    });

    // filter TBR books
    const tbrBooks = books.filter(function (book) {
        return book.status === "to-be-read";
    });

    // display each reading category
    displayCategory(tbrBooks, tbrList);
    displayCategory(currentlyReadingBooks, currentlyReadingList);
    displayCategory(readBooks, readList);
}

// show books within different categories
function displayCategory(categoryBooks, container) {

    // clears current category
    container.textContent = "";

    // add total number of books in each category
    const numOfBooks = document.createElement("p");
    numOfBooks.textContent = "Total Books: " + categoryBooks.length;
    container.appendChild(numOfBooks);

    // checks if category is empty
    if (categoryBooks.length === 0) {

        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No books in this category yet.";
        container.appendChild(emptyMessage);

        return;
    }

    // loops through all entered books
    categoryBooks.forEach(function (book) {

        // creates container for each books
        const bookCard = document.createElement("div");

        // book title
        const title = document.createElement("h4");
        title.textContent = book.title;

        // author info
        const author = document.createElement("p");
        author.textContent = "Author: " + book.author;

        // divider between books
        const divider = document.createElement("hr");

        // adds book info to book container
        bookCard.appendChild(title);
        bookCard.appendChild(author);
        bookCard.appendChild(divider);

        // adds book container to reading list
        container.appendChild(bookCard);

    });

}
displayBooks();