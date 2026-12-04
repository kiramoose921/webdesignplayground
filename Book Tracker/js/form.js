// Reading Tracker
// form.js
// k.burke

// intake form management

// import book management functions
import { addBook, getBookCount } from "./books.js";

// get the book form info
const bookForm = document.getElementById("book-form");

// book title input
const bookTitleInput = document.getElementById("book-title");

// author input
const bookAuthorInput = document.getElementById("book-author");

// reading status
const readingStatusInput = document.getElementById("reading-status");

// initalize book form 
export function initializeBookForm(onBookAdded) {
    
    bookForm.addEventListener("submit", function (event) {
    
        // stops page from refreshing
        event.preventDefault();
    
        // get book title
        const bookTitle = bookTitleInput.value.trim();
    
        // get author
        const bookAuthor = bookAuthorInput.value.trim();
    
        // reading status
        const readingStatus = readingStatusInput.value;
    
        // adds book to reading list
        addBook(bookTitle, bookAuthor, readingStatus);
    
        // callback after adding book to reading list
        onBookAdded();
    
        // prints total number of books
        console.log("Total Books: " + getBookCount());
    
        // resets entry form
        bookForm.reset();
    
    });
}