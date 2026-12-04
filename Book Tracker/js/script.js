// Reading Tracker
// script.js
// k.burke

// import display functions
import { displayBooks } from "./display.js";

// import form functions
import { initializeBookForm } from "./form.js";

// initialize book form
initializeBookForm(displayBooks);

// initialize reading list
displayBooks();