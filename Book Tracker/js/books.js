// Reading Tracker
// books.js
// k.burke

// book management and storage

// store all books
const books = [];

// creates and stores books
export function addBook(title, author, status) {

    const book = {
        title: title,
        author: author,
        status: status
    };

    // adds book to reading list
    books.push(book);
}

// gets books by reading status
export function getBooksByStatus(status) {

    return books.filter(function (book) {
        return book.status === status;
    });

}

// counts number of books
export function getBookCount () {
    return books.length;
}