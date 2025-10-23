const students = [
  {
    id: 1,
    name: "Tom",
    age: 18,
    city: "Bishkek",
    grades: [5, 4, 3, 5],
    hobbies: ["football", "gaming"],
    isGraduated: false,
  },
  {
    id: 2,
    name: "Anna",
    age: 20,
    city: "Osh",
    grades: [3, 2, 4, 3],
    hobbies: ["reading", "painting", "yoga"],
    isGraduated: true,
  },
  {
    id: 3,
    name: "Bob",
    age: 19,
    city: "Karakol",
    grades: [5, 5, 5, 4],
    hobbies: [],
    isGraduated: false,
  },
  {
    id: 4,
    name: "Lisa",
    age: 22,
    city: "Bishkek",
    grades: [4, 5, 5, 5],
    hobbies: ["volleyball", "travel"],
    isGraduated: true,
  },
  {
    id: 5,
    name: "John",
    age: 21,
    city: "Talas",
    grades: [2, 3, 2, 4],
    hobbies: ["movies", "football"],
    isGraduated: false,
  },
  {
    id: 6,
    name: "Mila",
    age: 23,
    city: "Osh",
    grades: [5, 4, 4, 5],
    hobbies: ["reading", "cooking"],
    isGraduated: true,
  },
  {
    id: 7,
    name: "Alex",
    age: 19,
    city: "Naryn",
    grades: [3, 3, 4, 3],
    hobbies: ["music", "football"],
    isGraduated: false,
  },
  {
    id: 8,
    name: "Kate",
    age: 20,
    city: "Bishkek",
    grades: [4, 4, 5, 5],
    hobbies: ["dance", "photography"],
    isGraduated: true,
  },
  {
    id: 9,
    name: "Nick",
    age: 18,
    city: "Talas",
    grades: [5, 5, 4, 5],
    hobbies: ["gaming", "reading"],
    isGraduated: false,
  },
  {
    id: 10,
    name: "Sara",
    age: 21,
    city: "Osh",
    grades: [4, 5, 3, 4],
    hobbies: ["travel", "yoga"],
    isGraduated: true,
  },
];

class Student {
  constructor({ id, name, age, city, grades, hobbies, isGraduated }) {
    this.id = id;
    this.name = name;
    this.age = age;
    this.city = city;
    this.grades = grades;
    this.hobbies = hobbies;
    this.isGraduated = isGraduated;
  }

  getAverageGrade() {
    return (
      this.grades.reduce((a, b) => a + b, 0) / this.grades.length
    ).toFixed(2);
  }

  getStatus() {
    return this.isGraduated ? "Выпускник " : "Учится ";
  }
}

const studentObjects = students.map((s) => new Student(s));

const container = document.getElementById("studentsContainer");

function renderStudents(list) {
  container.innerHTML = "";
  list.forEach((student) => {
    const statusColor = student.isGraduated ? "green" : "red";
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
          <div>
            <span class="status ${statusColor}"></span>
            <strong>${student.name}</strong>
          </div>
          <p>Возраст: ${student.age}</p>
          <p>Город: ${student.city}</p>
          <p>Оценки: ${student.grades.join(", ")}</p>
          <p>Средний балл: ${student.getAverageGrade()}</p>
          <p>Хобби: ${
            student.hobbies.length > 0 ? student.hobbies.join(", ") : "нет"
          }</p>
          <p>Статус: ${student.getStatus()}</p>
        `;
    container.appendChild(card);
  });
}

renderStudents(studentObjects);

const input = document.getElementById("searchInput");
const button = document.getElementById("searchBtn");

button.addEventListener("click", () => {
  const searchName = input.value.trim().toLowerCase();
  const index = studentObjects.findIndex(
    (s) => s.name.toLowerCase() === searchName
  );
  if (index !== -1) {
    alert(`Индекс студента: ${index}`);
  } else {
    alert("Пользователь не найден");
  }
});

const names = students.map((s) => s.name);
console.log("Имена студентов:", names);

const young = students.filter((s) => s.age <= 19);
console.log("Студенты не старше 19:", young);

const shortData = students.map((s) => ({
  id: s.id,
  name: s.name,
  grade: (s.grades.reduce((a, b) => a + b, 0) / s.grades.length).toFixed(2),
}));
console.log("Краткие данные:", shortData);

const ages = students.map((s) => s.age);
const ageDiff = Math.max(...ages) - Math.min(...ages);
console.log("Разница в возрасте:", ageDiff);

const graduatedCount = students.filter((s) => s.isGraduated).length;
console.log("Выпускников:", graduatedCount);

const bestStudent = students.reduce((best, s) => {
  const avg = s.grades.reduce((a, b) => a + b, 0) / s.grades.length;
  const bestAvg = best.grades.reduce((a, b) => a + b, 0) / best.grades.length;
  return avg > bestAvg ? s : best;
});
console.log(
  "Лучший студент:",
  bestStudent.hobbies.length > 0 ? bestStudent.hobbies : bestStudent.name
);

const reversed = [...students].reverse();
console.log("Перевернутый массив:", reversed);