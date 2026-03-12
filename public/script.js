/* REGISTER */

function register(){

fetch("/register",{

method:"POST",

headers:{"Content-Type":"application/json"},

body:JSON.stringify({

username:document.getElementById("username").value,
password:document.getElementById("password").value,
role:document.getElementById("role").value

})

})

.then(()=>alert("Registered Successfully"))

}



/* LOGIN */

function login(){

fetch("/login",{

method:"POST",

headers:{"Content-Type":"application/json"},

body:JSON.stringify({

username:document.getElementById("loginuser").value,
password:document.getElementById("loginpass").value

})

})

.then(res=>res.json())

.then(data=>{

if(data.role=="faculty"){

window.location="faculty.html"

}

else if(data.role=="student"){

window.location="student.html"

}

else{

alert("Invalid login")

}

})

}



/* CREATE ASSIGNMENT */

function createAssignment(){

fetch("/assignment/create",{

method:"POST",

headers:{"Content-Type":"application/json"},

body:JSON.stringify({

title:document.getElementById("title").value,
course:document.getElementById("course").value,
due_date:document.getElementById("due").value,
description:document.getElementById("desc").value

})

})

}



/* LOAD ASSIGNMENTS */

function loadAssignments(){

fetch("/assignments")

.then(res=>res.json())

.then(data=>{

let list=document.getElementById("assignmentList")

list.innerHTML=""

data.forEach(a=>{

list.innerHTML+=`<li>${a.title} - ${a.course}</li>`

})

})

}



/* SUBMIT ASSIGNMENT */

function submitAssignment(){

fetch("/submit",{

method:"POST",

headers:{"Content-Type":"application/json"},

body:JSON.stringify({

student_name:document.getElementById("student").value,
assignment_title:document.getElementById("assignment").value,
answer:document.getElementById("answer").value,
submission_date:new Date(),
status:"Submitted"

})

})

}



/* VIEW SUBMISSIONS */

function viewSubmissions(){

fetch("/submissions")

.then(res=>res.json())

.then(data=>{

let list=document.getElementById("submissionList")

list.innerHTML=""

data.forEach(s=>{

list.innerHTML+=`<li>${s.student_name} - ${s.assignment_title}</li>`

})

})

}