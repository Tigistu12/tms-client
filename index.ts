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
import { Temporal } from "@js-temporal/polyfill";
import { parseStudent, type Student } from "./models/student.model.js";
import {type AssessmentItem, calculateGrade } from "./models/assessment.model.js";
import {type EnrollmentStatus, describeEnrollment} from "./models/enrollment.model.js";
import { type Course, type CourseStatus, describeCourse} from "./models/course.model.js";
import { type ApiResponse, renderResponse } from "./models/api-response.model.js";
// console.log(
//   parseStudent({
//     id: "STU-001",
//     name: "Hana",
//   })
// );

// parseStudent({
//   id: 42,
//   name: "Test",
// });


// ======================================================
// Exercise 4: Assessment Types (Discriminated Unions)
// ======================================================

const quiz: AssessmentItem = {
  id: "QUIZ-001",
  kind: "quiz",
  title: "SQL Basics",
  correctAnswers: 8,
  totalQuestions: 10,
};

const lab: AssessmentItem = {
  id: "LAB-001",
  kind: "lab",
  title: "REST API Project",
  functionalityScore: 85,
  codeQualityScore: 90,
};

console.log("========== Exercise 4 ==========");
console.log(`Quiz grade: ${calculateGrade(quiz)}%`);
console.log(`Lab grade: ${calculateGrade(lab)}%`);

// Uncomment to verify readonly protection
// quiz.id = "QUIZ-999";


// ======================================================
// Exercise 5: Enrollment Lifecycle (State Machine Union)
// ======================================================

const pending: EnrollmentStatus = {
  status: "PENDING",
  requestedAt: Temporal.Now.instant(),
  studentId: "STU-001",
  courseId: "CRS-101",
};

const approved: EnrollmentStatus = {
  status: "APPROVED",
  approvedBy: "ADMIN-001",
  approvedAt: Temporal.Now.instant(),
};

const active: EnrollmentStatus = {
  status: "ACTIVE",
  startDate: Temporal.PlainDate.from("2026-09-01"),
  currentGrade: 84,
};

const completed: EnrollmentStatus = {
  status: "COMPLETED",
  finalGrade: 88,
  completedAt: Temporal.Now.instant(),
};

const dropped: EnrollmentStatus = {
  status: "DROPPED",
  reason: "Personal circumstances",
  droppedAt: Temporal.Now.instant(),
};

console.log("\n========== Exercise 5 ==========");
console.log(describeEnrollment(pending));
console.log(describeEnrollment(approved));
console.log(describeEnrollment(active));
console.log(describeEnrollment(completed));
console.log(describeEnrollment(dropped));


// ======================================================
// Exercise 5 Part B: Course Lifecycle
// ======================================================

const draftCourse: CourseStatus = {
  status: "DRAFT",
  createdBy: "Instructor-001",
  createdAt: Temporal.Now.instant(),
};

const publishedCourse: CourseStatus = {
  status: "PUBLISHED",
  publishedAt: Temporal.Now.instant(),
  syllabus: "Web Development Fundamentals Syllabus",
};

const activeCourse: CourseStatus = {
  status: "ACTIVE",
  enrolledCount: 28,
  startDate: Temporal.PlainDate.from("2026-09-01"),
};

const archivedCourse: CourseStatus = {
  status: "ARCHIVED",
  archivedAt: Temporal.Now.instant(),
  finalEnrollmentCount: 30,
};

const cancelledCourse: CourseStatus = {
  status: "CANCELLED",
  reason: "Insufficient enrollment",
  cancelledAt: Temporal.Now.instant(),
};

console.log("\n========== Exercise 5 Part B ==========");
console.log(describeCourse(draftCourse));
console.log(describeCourse(publishedCourse));
console.log(describeCourse(activeCourse));
console.log(describeCourse(archivedCourse));
console.log(describeCourse(cancelledCourse));


// ======================================================
// Exercise 6: Reusable API Response (Generics)
// ======================================================

const studentRes: ApiResponse<Student> = {
  status: "success",
  data: {
    id: "STU-001",
    name: "Dawit Bekele",
    enrollmentDate: Temporal.Now.instant(),
    gpa: 3.4,
  },
  fetchedAt: Temporal.Now.instant(),
};

console.log("\n========== Exercise 6 ==========");
console.log(
  renderResponse(
    studentRes,
    (s) => `${s.name} GPA: ${s.gpa ?? "N/A"}`
  )
);

const courseListRes: ApiResponse<Course[]> = {
  status: "success",
  data: [
    {
      id: "CRS-101",
      title: "Web Development Fundamentals",
      capacity: 30,
      startDate: Temporal.PlainDate.from("2026-09-01"),
    },
  ],
  fetchedAt: Temporal.Now.instant(),
};

console.log(
  renderResponse(
    courseListRes,
    (courses) => courses.map((c) => c.title).join(", ")
  )
);

const loadingResponse: ApiResponse<Student> = {
  status: "loading",
};

console.log(
  renderResponse(
    loadingResponse,
    (s: Student) => s.name
  )
);

const errorResponse: ApiResponse<Student> = {
  status: "error",
  message: "Student not found",
  statusCode: 404,
};

console.log(
  renderResponse(
    errorResponse,
    (s: Student) => s.name
  )
);


// ======================================================
// Exercise 7: Temporal Timestamps
// ======================================================

console.log("\n========== Exercise 7 ==========");

// 1. Record the exact moment an enrollment is approved (UTC)
const approvedAt = Temporal.Now.instant();

console.log(`Approved at (UTC): ${approvedAt}`);

// 2. Display in local timezone
const addisTime =
  approvedAt.toZonedDateTimeISO("Africa/Addis_Ababa");

const londonTime =
  approvedAt.toZonedDateTimeISO("Europe/London");

console.log(`Addis: ${addisTime.toPlainTime()}`);
console.log(`London: ${londonTime.toPlainTime()}`);

// Same moment, different wall-clock time

// 3. Course start date (date only, no time)
const courseStart =
  Temporal.PlainDate.from("2026-09-01");

const today = Temporal.Now.plainDateISO();

const daysUntilStart = today
  .until(courseStart)
  .total({ unit: "days" });

console.log(
  `${Math.floor(daysUntilStart)} days until course starts`
);

// 4. Assignment deadline duration
const deadline =
  Temporal.PlainDate.from("2026-12-15");

const remaining = today.until(deadline);

console.log(
  `${remaining.total({ unit: "days" })} days until assignment is due`
);