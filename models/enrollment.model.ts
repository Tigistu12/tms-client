import { Temporal } from "@js-temporal/polyfill";

/*
=========================================
Exercise 2: TMS Domain Models
=========================================
*/
export interface EnrollmentRecord {
  readonly studentId: string;
  readonly courseCode: string;
  enrolledAt: Temporal.Instant;
}