/*************************************************
 * Exercise 2: Testing Domain Models
 *************************************************/

// import { Temporal } from "@js-temporal/polyfill";
// import { Student } from "./models/student.model.js";

// const student: Student = {
//   id: "STU-001",
//   name: "Hana Tadesse",
//   enrollmentDate: Temporal.Now.instant(),
// };

// // Exercise 2 tests
// // student.id = "STU-999"; // readonly error
// // console.log(student.gpa.toFixed(2)); // null safety error
// console.log(student.gpa?.toFixed(2) ?? "Not yet graded");


/*************************************************
 * Exercise 3A: Type Guard (isStudent)
 *************************************************/

// import { isStudent } from "./models/student.model.js";

// function processStudent(raw: unknown) {
//   if (isStudent(raw)) {
//     const gpaDisplay = raw.gpa?.toFixed(2) ?? "Not yet graded";
//     console.log(`Student ${raw.name} GPA: ${gpaDisplay}`);
//   } else {
//     console.error("Invalid student data received");
//   }
// }

// processStudent({
//   id: "STU-001",
//   name: "Hana",
//   gpa: 3.7,
// });

// processStudent(42);


/*************************************************
 * Exercise 3B: parseStudent
 *************************************************/

import { parseStudent } from "./models/student.model.js";

console.log(
  parseStudent({
    id: "STU-001",
    name: "Hana",
  })
);

parseStudent({
  id: 42,
  name: "Test",
});