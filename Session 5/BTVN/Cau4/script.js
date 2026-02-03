let booksId = [];
let booksName = [];
let bookStatus = [
  "Hỏng nhẹ",
  "Hong nặng",
  "Cần sửa gấp",
  "Đã sửa xong",
  "Loại bỏ",
];
while (true) {
  let booksInput = prompt(
    "Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?",
  );
  if (!isNaN(booksInput) && booksInput > 0) {
    break;
  }
  alert("Vui lòng nhập số nguyên dương!");
}
for (let i = 0; i < booksInput; i++) {
  let id, name, statusIndex;
  while (true) {
    id = prompt(`Nhập mã số cuốn sách thứ ${i + 1}:`);
    if (id && id.trim() !== "") {
      break;
    }
    alert("ID không được để trống!");
  }
  while (true) {
    name = prompt(`Nhập tên cuốn sách thứ ${i + 1}:`);
    if (name && name.trim() !== "") {
      break;
    }
    alert("Tên sách không được để trống!");
  }
  while (true) {
    statusIndex = parseInt(
      prompt(
        `Nhập tình trạng cuốn sách thứ ${
          i + 1
        }1:Hỏng nhẹ, 2: Hỏng nặng, 3: Cần sửa gấp:`,
      ),
    );
    if (!isNaN(statusIndex) && statusIndex >= 1 && statusIndex <= 3) {
      break;
    }
    alert("Vui lòng nhập số từ 1 đến 3!");
  }
  booksId.push(id);
  booksName.push(name);
  bookStatus.push(bookStatus[statusIndex - 1]);
}
console.log("Danh sách tình trạng sách hôm nay:");
for (let i = 0; i < booksId.length; i++) {
  console.log(
    i +
      1 +
      ". [" +
      booksId[i] +
      "] " +
      booksName[i] +
      " - Status: " +
      bookStatus[i],
  );
}
while (true) {
  let action = parseInt(
    prompt(
      "Chọn chức năng:\n1: Chỉnh sửa Status\n2: Xoá sách\n0: Kết thúc & báo cáo ",
    ),
  );

  if (action === 0) break;

  if (action === 1) {
    let targetId = prompt("Nhập ID cuốn sách cần chỉnh sửa:");
    let foundIndex = -1;
    for (let i = 0; i < bookIds.length; i++) {
      if (bookIds[i] === targetId) {
        foundIndex = i;
        break;
      }
    }

    if (foundIndex !== -1) {
      let newStatusIdx;
      while (true) {
        newStatusIdx = parseInt(
          prompt(
            "Status mới cho cuốn sách " +
              bookNames[foundIndex] +
              ":\n1: Hỏng nhẹ\n2: Hỏng nặng\n3: Cần sửa gấp\n4: Đã sửa xong\n5: Loại bỏ",
          ),
        );
        if (!isNaN(newStatusIdx) && newStatusIdx >= 1 && newStatusIdx <= 5)
          break;
      }
      bookStatuses[foundIndex] = bookStatus[newStatusIdx - 1];
    } else {
      alert("Sách ID không thấy!");
    }
  } else if (action === 2) {
    let targetId = prompt("Nhập ID cuốn sách cần xoá:");
    let foundIndex = -1;
    for (let i = 0; i < bookIds.length; i++) {
      if (bookIds[i] === targetId) {
        foundIndex = i;
        break;
      }
    }

    if (foundIndex !== -1) {
      bookIds.splice(foundIndex, 1);
      bookNames.splice(foundIndex, 1);
      bookStatuses.splice(foundIndex, 1);
      alert("Sách đã được xoá thành công.");
    } else {
      alert("Sách ID không thấy!");
    }
  }

  console.log("--- Cập nhật ---");
  for (let i = 0; i < bookIds.length; i++) {
    console.log(
      i +
        1 +
        ". [" +
        bookIds[i] +
        "] " +
        bookNames[i] +
        " -Tình trạng: " +
        bookStatuses[i],
    );
  }
}

let repairedCount = 0;
let removedCount = 0;

for (let i = 0; i < bookStatuses.length; i++) {
  if (bookStatuses[i] === "Đã sửa xong") repairedCount++;
  if (bookStatuses[i] === "Loại bỏ") removedCount++;
}

console.log("--- Báo Cáo ---");
console.log("Tổng số sách còn lại: " + bookIds.length);
console.log("Số cuốn sách đã sửa xong: " + repairedCount);
console.log("Số cuốn sách đã loại bỏ: " + removedCount);
if (bookIds.length > 0) {
  console.log("Danh sách số sách còn lại:");
  for (let i = 0; i < bookIds.length; i++) {
    console.log(
      i +
        1 +
        ". [" +
        bookIds[i] +
        "] " +
        bookNames[i] +
        " (" +
        bookStatuses[i] +
        ")",
    );
  }
}
