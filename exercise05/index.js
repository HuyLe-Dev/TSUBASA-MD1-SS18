// Student manager: add, edit, delete, search, persistence in localStorage
(function () {
  const form = document.getElementById("student-form");
  const nameInput = document.getElementById("name");
  const ageInput = document.getElementById("age");
  const classInput = document.getElementById("class");
  const addBtn = document.getElementById("add-btn");
  const searchInput = document.getElementById("search");
  const tbody = document.querySelector("#students-table tbody");

  let students = JSON.parse(localStorage.getItem("students") || "[]");
  let editingIndex = -1;

  function save() {
    localStorage.setItem("students", JSON.stringify(students));
  }

  function render(filter = "") {
    tbody.innerHTML = "";
    students.forEach((s, idx) => {
      if (filter && !s.name.toLowerCase().includes(filter.toLowerCase()))
        return;
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${s.name}</td>
        <td>${s.age}</td>
        <td>${s.className}</td>
        <td class="actions">
          <button class="edit">Sửa</button>
          <button class="delete">Xóa</button>
        </td>`;
      // edit
      tr.querySelector(".edit").addEventListener("click", () => {
        editingIndex = idx;
        nameInput.value = s.name;
        ageInput.value = s.age;
        classInput.value = s.className;
        addBtn.textContent = "Lưu thay đổi";
      });
      // delete
      tr.querySelector(".delete").addEventListener("click", () => {
        if (confirm("Bạn có chắc muốn xóa sinh viên này?")) {
          students.splice(idx, 1);
          save();
          render(searchInput.value);
        }
      });
      tbody.appendChild(tr);
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const age = ageInput.value.trim();
    const className = classInput.value.trim();
    if (!name) {
      alert("Nhập tên sinh viên");
      nameInput.focus();
      return;
    }
    if (!age || isNaN(Number(age))) {
      alert("Nhập tuổi hợp lệ");
      ageInput.focus();
      return;
    }
    if (!className) {
      alert("Nhập tên lớp");
      classInput.focus();
      return;
    }

    if (editingIndex >= 0) {
      // update
      students[editingIndex] = { name, age: Number(age), className };
      editingIndex = -1;
      addBtn.textContent = "Thêm sinh viên";
    } else {
      // add
      students.push({ name, age: Number(age), className });
    }
    save();
    render(searchInput.value);
    form.reset();
    nameInput.focus();
  });

  searchInput.addEventListener("input", (e) => {
    render(e.target.value);
  });

  // initial render
  render();
})();
