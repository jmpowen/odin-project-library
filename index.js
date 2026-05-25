const myLibrary = [];

function Book(title, author, numOfPages, haveRead) {
  if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor.")
  }
  this.title = title;
  this.author = author;
  this.numOfPages = numOfPages;
  this.haveRead = haveRead;
  this.uniqueID = crypto.randomUUID();

  this.info = function() {
    return `${this.title} by ${this.author}, has ${this.numOfPages} pages, haveRead: ${this.haveRead}.`
  }
}

function addBookToLibrary(book) {
  if (book.title === undefined || book.title === null) {
    throw Error("You must have a title for this book.")
  }
  if (book.author === undefined || book.author === null) {
    throw Error("You must have an author for this book.")
  }
  if (book.numOfPages === undefined || book.numOfPages === null) {
    throw Error("You must have a number of pages for this book.")
  }
  if (book.haveRead === undefined || book.numOfPages === null) {
    book.haveRead = false;
  }
  myLibrary.push(new Book(book.title, book.author, book.numOfPages, book.haveRead))
}