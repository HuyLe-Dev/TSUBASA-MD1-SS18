const courses = [
  { name: "HTML", complete: false },
  { name: "CSS", complete: false },
  { name: "Basic of javascript", complete: false },
  { name: "Node package Manager (npm)", complete: false },
  { name: "Git", complete: false },
];

let nameCourse = "";
let complete = false;

function printCourses(courses) {
  courses.forEach((element) => {
    console.log(element);
  });
}

while (true) {
  let cmd = prompt(`
    ===== MENU CHỨC NĂNG =====
    Vui lòng chọn một chức năng:

    C: Thêm khóa học mới (nhập tên + trạng thái true/false), sau đó in lại danh sách.

    R: In toàn bộ khóa học theo mẫu (số. tên \n Complete: true/false).

    U: Cập nhật theo vị trí (nhập số 1-based), nhập tên mới và trạng thái mới, sau đó in lại.

    D: Xóa theo vị trí (số 1-based) và in lại.

    E: Thoát chương trình và in: “Cảm ơn bạn đã đến với Rikkei Academy”.

    Nhập vào một trong các chữ cái: C / R / U / D / E
  `);
  if (cmd === null) {
    cmd = "E";
  }
  switch (cmd) {
    case "C": {
      nameCourse = prompt("Nhập tên khoa hoc:");
      complete = Number(
        prompt("Trang thai hoan thanh (1: Hoan thanh/ 2: Chua hoan thang):")
      );

      if (nameCourse) {
        alert("Đã lưu tên: " + nameCourse);
      } else {
        alert("Bạn chưa nhập tên.");
        break;
      }

      if (complete == 1 || complete == 2) {
        alert("Đã lưu trang thai");
      } else {
        alert("Sai dinh dang, moi nhap lai");
        break;
      }

      courses.push({
        name: nameCourse || "Untitled",
        complete: complete == 1 ? true : false,
      });
      console.log("\nĐã thêm khóa học. Danh sách hiện tại:");
      printCourses(courses);
      break;
    }
    case "R": {
      console.log("\nDanh sách khóa học:");
      printCourses(courses);
      break;
    }
    case "U": {
      const posInput = Number(
        prompt("Nhập vị trí (số) của khóa học muốn update: ")
      );
      if (posInput < 1 || posInput > courses.length) {
        alert("Vị trí không hợp lệ. Vui lòng thử lại.");
        break;
      }
      const idx = posInput - 1;

      const newName = prompt("Nhập tên khoa hoc:");
      const newComplete = Number(
        prompt("Trang thai hoan thanh (1: Hoan thanh/ 2: Chua hoan thang):")
      );

      if (newName) {
        alert("Đã lưu tên: " + newName);
      } else {
        alert("Bạn chưa nhập tên.");
        break;
      }

      if (newComplete == 1 || newComplete == 2) {
        alert("Đã lưu trang thai");
      } else {
        alert("Sai dinh dang, moi nhap lai");
        break;
      }

      courses[idx].name = newName || courses[idx].name;
      courses[idx].complete = newComplete;
      console.log("\nĐã cập nhật. Danh sách hiện tại:");
      printCourses(courses);
      break;
    }
    case "D": {
      const posInput = Number(
        prompt("Nhập vị trí (số) của khóa học muốn update: ")
      );
      if (posInput < 1 || posInput > courses.length) {
        alert("Vị trí không hợp lệ. Vui lòng thử lại.");
        break;
      }
      const idx = posInput - 1;
      const removed = courses.splice(idx, 1);
      console.log(`\nĐã xóa: ${removed[0].name}. Danh sách hiện tại:`);
      printCourses(courses);
      break;
    }
    case "E": {
      console.log("\nCảm ơn bạn đã đến với Rikkei Academy");
      break;
    }
    default: {
      console.log("Lựa chọn không hợp lệ. Vui lòng nhập C, R, U, D hoặc E.");
      break;
    }
  }
  if (cmd === "E") {
    break;
  }
}
