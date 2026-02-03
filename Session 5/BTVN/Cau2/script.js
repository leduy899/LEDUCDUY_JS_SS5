let arr = [];
while (true) {
  let books = prompt("Hoom nay có bao nhiêu cuốn sách bị trả muộn? > 0");
  if (!isNaN(books) && books > 0) {
    break;
  }
  alert("Vui lòng nhập số dương!");
}
for (let i = 1; i <= books; i++) {
  let bookName = prompt("Nhập tên cuốn sách bị trả muộn thứ " + i + ":");
  arr.push(bookName);
}
let totalLateBooks = 0;
for (let i = 0; i < arr.length; i++) {
  totalLateBooks++;
}
console.log(`Tổng số cuốn sách bị trả muộn:  ${totalLateBooks}`);
console.log(`Danh sách các cuốn sách bị trả muộn:`);
for (let i = 0; i < arr.length; i++) {
  console.log(i + 1 + ". " + arr[i]);
}
let longTittleCount = 0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i].length > 20) {
    longTittleCount++;
  }
}
console.log(`Số cuốn sách có tiêu đề dài hơn 20 ký tự: ${longTittleCount}`);
