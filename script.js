const studentName = "Gabrielle Rose Paradero";

const age = 17;

const gradeAndSection = "Grade 11 - Jasper/Onyx (ICT)";

const favoriteSubject = "ICT";

console.log("Student Name: " + studentName);
console.log("Age: " + age);
console.log("Grade and Section: " + gradeAndSection);
console.log("Favorite Subject: " + favoriteSubject);

document.getElementById("studentName").textContent = studentName;
document.getElementById("studentAge").textContent = age;
document.getElementById("studentGrade").textContent = gradeAndSection;
document.getElementById("favoriteSubject").textContent = favoriteSubject;
