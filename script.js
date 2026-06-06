let editIndex = -1;

// SAVE / ADD
document.getElementById("studentForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let mobile = document.getElementById("mobile").value;
  let course = document.getElementById("course").value;

  let students = JSON.parse(localStorage.getItem("students")) || [];

  let student = { name, email, mobile, course };

  if(editIndex === -1){
    students.push(student);
  } else {
    students[editIndex] = student;
    editIndex = -1;
  }

  localStorage.setItem("students", JSON.stringify(students));

  this.reset();
  displayStudents();
});

// DISPLAY
function displayStudents() {
  let students = JSON.parse(localStorage.getItem("students")) || [];
  let table = document.getElementById("studentTable");

  table.innerHTML = `
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>Mobile</th>
      <th>Course</th>
      <th>Action</th>
    </tr>
  `;

  students.forEach((s, index) => {
    let row = table.insertRow();

    row.insertCell(0).innerText = s.name;
    row.insertCell(1).innerText = s.email;
    row.insertCell(2).innerText = s.mobile;
    row.insertCell(3).innerText = s.course;

    row.insertCell(4).innerHTML = `
      <button onclick="editStudent(${index})">Edit</button>
      <button onclick="deleteStudent(${index})">Delete</button>
    `;
  });
}

// DELETE
function deleteStudent(index){
  let students = JSON.parse(localStorage.getItem("students")) || [];
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}

// EDIT
function editStudent(index){
  let students = JSON.parse(localStorage.getItem("students")) || [];

  document.getElementById("name").value = students[index].name;
  document.getElementById("email").value = students[index].email;
  document.getElementById("mobile").value = students[index].mobile;
  document.getElementById("course").value = students[index].course;

  editIndex = index;
}

// SEARCH
function searchStudent() {
  let filter = document.getElementById("search").value.toLowerCase();
  let students = JSON.parse(localStorage.getItem("students")) || [];

  let table = document.getElementById("studentTable");

  table.innerHTML = `
    <tr>
      <th>Name</th>
      <th>Email</th>
      <th>Mobile</th>
      <th>Course</th>
      <th>Action</th>
    </tr>
  `;

  students.forEach((s, index) => {
    if (
      s.name.toLowerCase().includes(filter) ||
      s.email.toLowerCase().includes(filter) ||
      s.mobile.includes(filter) ||
      s.course.toLowerCase().includes(filter)
    ) {
      let row = table.insertRow();

      row.insertCell(0).innerText = s.name;
      row.insertCell(1).innerText = s.email;
      row.insertCell(2).innerText = s.mobile;
      row.insertCell(3).innerText = s.course;

      row.insertCell(4).innerHTML = `
        <button onclick="editStudent(${index})">Edit</button>
        <button onclick="deleteStudent(${index})">Delete</button>
      `;
    }
  });
}

// LOAD DATA
displayStudents();