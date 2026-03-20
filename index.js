const myLibrary = [];

function Book(name) {
  // the constructor...
  this.name= name;
  this.id = crypto.randomIIID();
}

function addBookToLibrary(name) {
  // take params, create a book then store it in the array
  const book = new Book(name);
  myLibrary.push(book);
  
}
let myWindow = null;
function openSmallWindow() {
  const url = 'input.html';
  const name = 'smallWindow'; // Name of the window
  const features = 'width=400,height=300,resizable=no,scrollbars=no,toolbar=no,menubar=no,location=no,status=no'; // Window specifications

  // Open the window
  myWindow = window.open(url, name, features);

}
function addedbook(){
     const nameInput = document.getElementById('nameInput');

    const nameValue = nameInput.value;
    addBookToLibrary(nameValue);
    myWindow.close();
  
}

