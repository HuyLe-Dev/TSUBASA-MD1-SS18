// Bài 1: Tạo một đối tượng chứa thông tin về một người bao gồm tên, tuổi, địa chỉ và số điện thoại.
//  Sau đó truy xuất các thuộc tính của đối tượng trên
// Bài 2: Viết chương trình tạo đối tượng student có cặp key và value tương ứng như dưới đây,
//  sau đó khởi tạo đối tượng newStudent có các thuộc tính tương tự (value tự điền).
//  Sau đó tạo mảng “students” để chứa chúng.
// Cuối cùng truy xuất các thuộc tính của đối tượng “newStudent” sau khi thêm vào mảng “students”

let person = new Object({
  name: "Huy",
  age: 24,
  address: "Toyama ken, takaoka shi",
  phoneNumber: "0123456789",
});

console.log("name", person.name);
console.log("age", person.age);
console.log("address", person.address);
console.log("phoneNumber", person.phoneNumber);

let students = [];

let student = new Object({
  id: 1,
  name: "Nguyen Van A",
  gender: "Boy",
  age: 20,
  mark: 8,
});

let student2 = new Object({
  id: 2,
  name: "Nguyen Thi Lan",
  gender: "Girl",
  age: 20,
  mark: 8,
});

let newStudent = new Object({
  id: 2,
  name: "Nguyen Van B",
  gender: "Boy",
  age: 20,
  mark: 2,
});

students.push(student, newStudent, student2);
console.log("New student: ", students[1]);

// Bài 3: Với dữ liệu từ bài 2
//  hãy tìm ra học sinh có điểm cao nhất và in ra toàn bộ thông tin của học sinh đó
// ! Cach nay chi tim duoc 1 nguoi co diem cao nhat, khi hai nguoi bang diem thi khong the xu ly duoc
// let maxMark = Math.max(...students.map((o) => o.mark));
// let goodStudent = students.find((item) => item.mark == maxMark);
// console.log(`Hoc sinh co diem cao nhat la ${maxMark}. `);
// console.log("🚀 ~ goodStudent:", goodStudent);

let maxMark = Math.max(...students.map((s) => s.mark));
let goodStudents = students.filter((s) => s.mark === maxMark);

console.log(
  `Có ${goodStudents.length} học sinh đạt điểm cao nhất (${maxMark}):`
);

goodStudents.forEach((s) => {
  console.log("goodStudents", s);
});
