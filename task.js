
// عرض بيانات الطلاب

const students = [
  {
    name: "Ahmed",
    age: 17,
    grade: "A",
    subject: "Math",
    teacher: "Mr. Khaled",
    isPresent: true,
    absences: 1,
    score: 92,
  },
  {
    name: "Mahmoud",
    age: 18,
    grade: "B",
    subject: "Physics",
    teacher: "Ms. Salma",
    isPresent: true,
    absences: 2,
    score: 85,
  },
  {
    name: "Sara",
    age: 17,
    grade: "A+",
    subject: "English",
    teacher: "Mr. Tamer",
    isPresent: false,
    absences: 0,
    score: 98,
  },
  {
    name: "Omar",
    age: 16,
    grade: "C",
    subject: "History",
    teacher: "Mrs. Dina",
    isPresent: false,
    absences: 4,
    score: 67,
  },
  {
    name: "Nour",
    age: 17,
    grade: "B+",
    subject: "Biology",
    teacher: "Mr. Yasser",
    isPresent: true,
    absences: 1,
    score: 89,
  },
  {
    name: "Youssef",
    age: 18,
    grade: "A-",
    subject: "Chemistry",
    teacher: "Ms. Fatma",
    isPresent: true,
    absences: 0,
    score: 91,
  },
  {
    name: "Hala",
    age: 16,
    grade: "C+",
    subject: "Geography",
    teacher: "Mr. Ahmed",
    isPresent: false,
    absences: 3,
    score: 72,
  },
];


// حساب القيم الإحصائية باستخدام while loop
let i = 0;
let topStudents = 0;
let absents = 0;

while (i < students.length) {
  if (students[i].absences > 3) {
    absents++;
  }
  if (students[i].grade >= 90) {
    topStudents++;
  }
  i++;
}

// عرض الإحصائيات في أعلى الصفحة
document.write(`
  <div class="stats">
    <h2> Student Statistics</h2>
    <p>عدد المتفوقين (≥ 90): ${topStudents}</p>
    <p> عدد الغائبين (أكثر من 3 مرات): ${absents}</p>
  </div>
`);

//  عرض بيانات الطلاب
for (let student of students) {
  document.write(`
    <div class="student-card">
      <h3>${student.name}</h3>
      <p> degree: ${student.grade}</p>
      <p> absences: ${student.absences}</p>
  `);

  // شرط الحضور والدرجات
  if (student.grade >= 90 && student.absences <= 3) {
    document.write(`<p class="excellent"> Excellent Student</p>`);
  } else if (student.absences > 3 || student.grade < 50) {
    document.write(`<p class="tracking">⚠️ Needs Tracking</p>`);
  } else {
    document.write(`<p class="new">🆕 New Student</p>`);
  }

  // تصنيف التقدير باستخدام switch
  switch (student.evaluation) {
    case "A":
      document.write(`<p> ممتاز</p>`);
      break;
    case "A+":
      document.write(`<p> ممتاز جدًا</p>`);
      break;
    case "B":
      document.write(`<p> جيد</p>`);
      break;
    case "B-":
      document.write(`<p> جيد جدًا</p>`);
      break;
    case "C+":
      document.write(`<p> تحت المتوسط</p>`);
      break;
    case "C":
      document.write(`<p> ضعيف</p>`);
      break;
    default:
      document.write(`<p>غير مصنف</p>`);
  }

  document.write(`</div>`);
}