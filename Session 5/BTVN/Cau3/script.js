let booksId = [];
let booksName = [];
let inventoryQuantity = [];
while (true) {
  let user_input = prompt(
    "Có bao nhiêu loại sách cần kiểm tra bổ sung hôm nay? ( số nguyên dương)",
  );
  if (!isNaN(user_input) && user_input > 0) {
    break;
  }
  alert("Vui lòng nhập số nguyên dương!");
}
for (let i = 0; i < numBookTypes; i++) {
  let currentId, currentName, currentQty;

  while (true) {
    currentId = prompt("Nhạp ID của cuốn sách thứ " + (i + 1) + ":");
    if (currentId && currentId.trim() !== "") {
      break;
    }
    alert("ID sách không được để trống!");
  }

  while (true) {
    currentName = prompt("Nhập tên cuốn sách thứ " + (i + 1) + ":");
    if (currentName && currentName.trim() !== "") {
      break;
    }
    alert("Sách tên không được để trống!");
  }

  while (true) {
    currentQty = parseInt(
      prompt(
        "Nhập số lượng tồn kho hiện tại của cuốn sách " + currentName + ":",
      ),
    );
    if (!isNaN(currentQty) && currentQty >= 0) {
      break;
    }
    alert("Số lượng tồn kho phải là một số nguyên không âm (0 hoặc lớn hơn)!");
  }
  bookIds.push(currentId);
  bookNames.push(currentName);
  inventoryQuantities.push(currentQty);
}
console.log("Total book types checked: " + bookIds.length);

let priorityCount = 0;
for (let i = 0; i < inventoryQuantities.length; i++) {
  if (inventoryQuantities[i] <= 5) {
    priorityCount++;
  }
}
console.log(
  "Số lượng sách cần bổ sung ưu tiên (số lượng tồn kho <= 5): " + priorityCount,
);

console.log("Danh sách ID sách hết hàng:");
for (let i = 0; i < inventoryQuantities.length; i++) {
  if (inventoryQuantities[i] === 0) {
    console.log("- " + bookIds[i]);
  }
}

console.log("Danh sách tồn kho chi tiết:");
for (let i = 0; i < bookIds.length; i++) {
  console.log(
    i +
      1 +
      ". [" +
      bookIds[i] +
      "] " +
      bookNames[i] +
      " - Kho: " +
      inventoryQuantities[i],
  );
}
