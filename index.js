let myLibrary = [];

class Book {
  constructor(title, author, numOfPages, haveRead) {
    this.title = title;
    this.author = author;
    this.numOfPages = numOfPages;
    this.haveRead = haveRead;
    this.uniqueID = crypto.randomUUID();
  }
  
  info() {
    return `${this.title} by ${this.author} has ${this.numOfPages} pages, have read: ${this.haveRead}.`;
  }
}
/*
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
*/

const got = new Book("Game Of Thrones", "George R.R. Martin", 342, true);
const hpatss = new Book("Harry Potter and the Sorcerer's Stone", "J.K. Rowling", 198, true);
const prophet = new Book("Prophet", "Helen McDonald and Sin Blache", 242, false);

myLibrary.push(got);
myLibrary.push(hpatss);
myLibrary.push(prophet);

const CARDS_WRAPPER = document.getElementById('cards-wrapper');
const ADD_BOOK_BUTTON = document.getElementById('add-book');
const NEW_BOOK_DIALOG = document.getElementById('new-book-dialog')

const TITLE_INPUT = document.getElementById('title');
const AUTHOR_INPUT = document.getElementById('author');
const NUM_OF_PAGES_INPUT = document.getElementById('pages');
const HAVE_READ_INPUT = document.getElementById('haveRead');
const SUBMIT_BOOK_BUTTON = document.getElementById('submit-book');
const ERROR_MESSAGE_P = document.getElementById('error-message');

function checkFormValues() {
  if (TITLE_INPUT.value === "" ||
    AUTHOR_INPUT.value === "" ||
    NUM_OF_PAGES_INPUT.value ===""
  ) {
    return false;
  } else {
    return true;
  }
}

function displayBooks() {
  CARDS_WRAPPER.innerHTML = "";
  myLibrary.forEach(book => {
    const cardDiv = document.createElement('article');
    cardDiv.className = "book-card";
    cardDiv.setAttribute("data-index", book.uniqueID);

    const deleteBookBtn = document.createElement('button');
    deleteBookBtn.className = "delete-book-btn";
    deleteBookBtn.textContent = "X";

    deleteBookBtn.addEventListener('click', event => {
      myLibrary = myLibrary.filter(item => item.uniqueID !== book.uniqueID);
      displayBooks();
    });

    const cardBookTitle = document.createElement('h2');
    cardBookTitle.className = "book-title";
    cardBookTitle.textContent = book.title;

    const cardBookAuthor = document.createElement('p');
    cardBookAuthor.className = "book-author";
    cardBookAuthor.textContent = `By: ${book.author}`;

    const cardBookPages = document.createElement('p');
    cardBookPages.className = "book-pages";
    cardBookPages.textContent = `${book.numOfPages} pages`;

    const cardBookRead = document.createElement('p');
    cardBookRead.className = "book-read";
    cardBookRead.textContent = "Have you read this book?";

    const cardBookReadOptionLabel = document.createElement('label');
    cardBookReadOptionLabel.className = "toggle-label-text"
    cardBookReadOptionLabel.htmlFor = `readValue-${book.uniqueID}`;
    cardBookReadOptionLabel.appendChild(document.createTextNode(""));

    const cardBookReadOption = document.createElement('input');


    cardBookReadOption.className = "read-checkbox-toggle"
    cardBookReadOption.type = "checkbox";
    cardBookReadOption.id = `readValue-${book.uniqueID}`;
    cardBookReadOption.checked = book.haveRead;

    cardBookReadOptionLabel.appendChild(cardBookReadOption);

    const cardBookReadOptionToggle = document.createElement('span');
    cardBookReadOptionToggle.className = "slider round";

    cardBookReadOptionLabel.appendChild(cardBookReadOptionToggle);

    cardBookReadOption.addEventListener('change', (event) => {
      if (event.target.checked) {
        cardBookReadOptionToggle.textContent = "Yes";
      } else {
        cardBookReadOptionToggle.textContent = "No";
      }
    })

    if (cardBookReadOption.checked) {
      cardBookReadOptionToggle.textContent = "Yes";
    } else {
      cardBookReadOptionToggle.textContent = "No";
    }
    
    cardBookRead.append(cardBookReadOptionLabel);

    cardDiv.append(
      deleteBookBtn,
      cardBookTitle,
      cardBookAuthor,
      cardBookPages,
      cardBookRead,
    );
    CARDS_WRAPPER.appendChild(cardDiv);
  })
}

function clearValues() {
  TITLE_INPUT.value = "";
  AUTHOR_INPUT.value = "";
  NUM_OF_PAGES_INPUT.value = "";
  HAVE_READ_INPUT.value = false;
}

SUBMIT_BOOK_BUTTON.addEventListener('click', e => {
  if(checkFormValues()) {
    myLibrary.push(new Book(TITLE_INPUT.value, AUTHOR_INPUT.value, NUM_OF_PAGES_INPUT.value, HAVE_READ_INPUT.checked));
    displayBooks();
    clearValues();
    NEW_BOOK_DIALOG.close();
  } else {
    ERROR_MESSAGE_P.innerHTML = "You must fill out all fields in order to submit."
  }
  e.preventDefault();
})


displayBooks();