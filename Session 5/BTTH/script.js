let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];
let isRunning = true;

while (isRunning) {
  let menu =
    "=== QUẢN LÝ THƯ VIỆN 4.0 ===\n" +
    "1. Xem danh sách\n" +
    "2. Thêm sách\n" +
    "3. Mượn sách (Xóa)\n" +
    "4. Cập nhật tên sách\n" +
    "5. Sắp xếp A-Z\n" +
    "0. Thoát\n" +
    "Nhập lựa chọn của bạn:";

  let choice = prompt(menu);

  if (choice === "1") {
    console.log("=> Danh sách hiện tại (" + books.length + " cuốn):");
    for (let i = 0; i < books.length; i++) {
      console.log(i + 1 + ". " + books[i]);
    }
    alert("Đã hiển thị danh sách trong Console (F12)");
  } else if (choice === "2") {
    let newBookName = prompt("Nhập tên cuốn sách mới:");
    if (newBookName) {
      books.push(newBookName);
      console.log("Đã thêm thành công!");
      alert("Đã thêm thành công!");
    }
  } else if (choice === "3") {
    let bookToBorrow = prompt("Nhập tên sách muốn mượn:");
    let index = books.indexOf(bookToBorrow);

    if (index !== -1) {
      books.splice(index, 1);
      console.log("Đã cho mượn cuốn '" + bookToBorrow + "'.");
      alert("Đã cho mượn cuốn '" + bookToBorrow + "'.");
    } else {
      console.log("Lỗi: Không tìm thấy sách " + bookToBorrow + "!");
      alert("Lỗi: Không có sách này trong kho");
    }
  } else if (choice === "4") {
    let oldBookName = prompt("Nhập tên sách cũ cần sửa:");
    let indexUpdate = books.indexOf(oldBookName);

    if (indexUpdate !== -1) {
      let newName = prompt("Nhập tên mới:");
      if (newName) {
        books[indexUpdate] = newName;
        console.log("Cập nhật thành công!");
        alert("Cập nhật thành công!");
      }
    } else {
      alert("Không tìm thấy sách này trong kho!");
    }
  } else if (choice === "5") {
    books.sort();
    console.log("Đã sắp xếp kệ sách.");
    alert("Đã sắp xếp danh sách theo bảng chữ cái. Kiểm tra Console.");
    console.log("=> Danh sách sau khi sắp xếp:");
    for (let i = 0; i < books.length; i++) {
      console.log(i + 1 + ". " + books[i]);
    }
  } else if (choice === "0") {
    isRunning = false;
    alert("Đã thoát chương trình.");
  } else {
    alert("Lựa chọn không hợp lệ, vui lòng nhập lại.");
  }
}
