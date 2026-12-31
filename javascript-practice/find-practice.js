const students = [
    { name: "Yusuf", score: 75 },
    { name: "Ali", score: 45 },
    { name: "Saeed", score: 90 },
    { name: "Nasredeen", score: 80 }
];

const firstTopStudent = students.find((student) => student.score >= 80);

console.log(firstTopStudent);