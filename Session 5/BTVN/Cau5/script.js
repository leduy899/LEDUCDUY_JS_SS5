const booksId = [];
const booksName = [];
const booksCategory = [];
const inventoryQuantity = [];

let numberOfBooks = Number(
  prompt("Có bao nhiêu loại sách cần nhập thông tin hôm nay?"),
);

for (let i = 0; i < numberOfBooks; i++) {
  let currentId = "";
  while (true) {
    currentId = prompt(`Nhập mã sách thứ ${i + 1}:`);
    let isDuplicate = false;
    if (currentId === null || currentId.trim() === "") {
      isDuplicate = true;
    } else {
      for (let j = 0; j < booksId.length; j++) {
        if (booksId[j] === currentId) {
          isDuplicate = true;
          break;
        }
      }
    }
    if (!isDuplicate) {
      break;
    } else {
      alert("Mã sách không được để trống và phải duy nhất. Vui lòng nhập lại.");
    }
  }
  booksId.push(currentId);

  let currentName = "";
  while (true) {
    currentName = prompt(`Nhập tên sách thứ ${i + 1}: "${booksId[i]}"`);
    if (currentName !== null && currentName.trim() !== "") {
      break;
    }
  }
  booksName.push(currentName);

  let currentCategory = prompt(
    `Nhập các thể loại của sách thứ ${i + 1} (các thể loại cách nhau bởi dấu phẩy):`,
  );
  booksCategory.push(currentCategory);

  let currentQuantity = -1;
  while (true) {
    currentQuantity = Number(
      prompt(`Nhập số lượng tồn kho của sách thứ ${i + 1}:`),
    );
    if (!isNaN(currentQuantity) && currentQuantity >= 0) {
      break;
    }
  }
  inventoryQuantity.push(currentQuantity);
}

let programmingBookCount = 0;
for (let i = 0; i < numberOfBooks; i++) {
  if (booksCategory[i].toLowerCase().includes("lập trình")) {
    programmingBookCount++;
  }
}
console.log(`Tổng số sách thuộc thể loại 'Lập trình': ${programmingBookCount}`);

console.log("Danh sách mã sách thuộc cả hai thể loại 'JavaScript' và 'Web':");
for (let i = 0; i < numberOfBooks; i++) {
  if (
    booksCategory[i].includes("JavaScript") &&
    booksCategory[i].includes("Web")
  ) {
    console.log(booksId[i]);
  }
}

let minQuantity = inventoryQuantity[0];
let minIndex = 0;
for (let i = 1; i < numberOfBooks; i++) {
  if (inventoryQuantity[i] < minQuantity) {
    minQuantity = inventoryQuantity[i];
    minIndex = i;
  }
}

console.log("Loại sách có số lượng tồn kho thấp nhất:");
console.log(
  `Mã sách: ${booksId[minIndex]}, Tên sách: ${booksName[minIndex]}, Tồn kho: ${inventoryQuantity[minIndex]}`,
);
