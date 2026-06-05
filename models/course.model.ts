import { Temporal } from "@js-temporal/polyfill";

/*
=========================================
Exercise 2: TMS Domain Models
=========================================
*/
export interface Course {
  readonly id: string;
  title: string;
  capacity: number;
  startDate?: Temporal.PlainDate;
}