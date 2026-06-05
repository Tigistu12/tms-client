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

// enrollment lifecycle (state machine union)
export type EnrollmentStatus = 
|{
  status: "PENDING";
  requestedAt: Temporal.Instant;
  studentId: string;
  courseCode: string;
}

|{status: "APPROVED"; approvedBy: string; approvedAt: Temporal.Instant}
|{status: "ACTIVE"; startDate: Temporal.PlainDate; currentGrade?: number}
|{status: "COMPLETED"; finalGrade: number; completedAt: Temporal.Instant}
|{status: "DROPPED"; reason: string; droppedAt: Temporal.Instant};

export function describeEnrollment(
  enrollment: EnrollmentStatus
):string {
  switch (enrollment.status){
    case "PENDING":
      return `Awaiting approval since ${enrollment.requestedAt}`;
      
      case "APPROVED":
        return `approved by ${enrollment.approvedBy}`;
       
        case "ACTIVE":
          return enrollment.currentGrade !== undefined
            ? `In progress grade so fat: ${enrollment.currentGrade}`
            : `In progress not yet graded`;

            case "COMPLETED":
              return `Finished with ${enrollment.finalGrade}`;
              
              case "DROPPED":
                return `Dropped: ${enrollment.reason}`;

                default:{
                  const _check: never = enrollment;
                  throw new Error(`Unhandled status: ${JSON.stringify(_check)}`);
                }
  }
}