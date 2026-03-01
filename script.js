var form = document.getElementById("form");

var studentList = document.getElementById("studentList");

var students = JSON.parse(localStorage.getItem("students")) || [];

displayStudents();

form.addEventListener("submit", function(e){

e.preventDefault();

var name = document.getElementById("name").value;

var rollNo = document.getElementById("rollNo").value;

var email = document.getElementById("email").value;

var phone = document.getElementById("phone").value;

var course = document.getElementById("course").value;

var cgpa = document.getElementById("cgpa").value;

students.push({name,rollNo,email,phone,course,cgpa});

localStorage.setItem("students", JSON.stringify(students));

displayStudents();

form.reset();

});

function displayStudents(){

studentList.innerHTML="";

students.forEach(function(student,index){

studentList.innerHTML +=

`<tr>

<td>${student.name}</td>

<td>${student.rollNo}</td>

<td>${student.email}</td>

<td>${student.phone}</td>

<td>${student.course}</td>

<td>${student.cgpa}</td>

<td>

<button class="edit" onclick="editStudent(${index})">Edit</button>

<button class="delete" onclick="deleteStudent(${index})">Delete</button>

</td>

</tr>`;

});

}

function deleteStudent(index){

students.splice(index,1);

localStorage.setItem("students", JSON.stringify(students));

displayStudents();

}

function editStudent(index){

document.getElementById("name").value = students[index].name;

document.getElementById("rollNo").value = students[index].rollNo;

document.getElementById("email").value = students[index].email;

document.getElementById("phone").value = students[index].phone;

document.getElementById("course").value = students[index].course;

document.getElementById("cgpa").value = students[index].cgpa;

deleteStudent(index);

}