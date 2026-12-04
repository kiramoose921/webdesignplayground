// Reading Tracker
// display.js
// k.burke

// reading list display settings

// import book management functions
import { getBooksByStatus } from "./books.js";

// currently reading list container
const currentlyReadingList = document.getElementById("currently-reading-list");

// read book container
const readList = document.getElementById("read-list");

// TBR container
const tbrList = document.getElementById("to-be-read-list");

// displaying books to reading list
export function displayBooks() {

    // filter currently reading books
    const currentlyReadingBooks = getBooksByStatus("currently-reading");

    // filter read books
    const readBooks = getBooksByStatus("read");

    // filter TBR books
    const tbrBooks = getBooksByStatus("to-be-read");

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

    // loops through books per category 
    categoryBooks.forEach(function (book) {

        // creates container for each book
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