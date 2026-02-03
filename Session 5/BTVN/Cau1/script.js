let bookList = [];
let numberOfBooks;

while (true) {
  numberOfBooks = parseInt(prompt("How many books do you want to return?"));
  if (!isNaN(numberOfBooks) && numberOfBooks > 0) {
    break;
  }
  alert("Invalid input! Please enter a positive integer.");
}

for (let i = 1; i <= numberOfBooks; i++) {
  let bookName = prompt("Enter book title #" + i + ":");
  bookList.push(bookName);
}

let totalBooks = 0;
for (let i = 0; i < bookList.length; i++) {
  totalBooks++;
}

console.log("Total books returned: " + totalBooks);
console.log("List of returned books:");
for (let i = 0; i < bookList.length; i++) {
  console.log(i + 1 + ". " + bookList[i]);
}
