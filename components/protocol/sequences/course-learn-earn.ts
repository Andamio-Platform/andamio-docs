/**
 * course-learn-earn — the Student path from enrolling to claiming a credential.
 *
 * Each step links once to the Surface 1 lifecycle; it is not re-described here.
 */

import { LIFECYCLE_LINK, type Sequence } from "@/components/protocol/sequences/types";

export const courseLearnEarn: Sequence = {
  id: "course-learn-earn",
  title: "Course · Learn & earn",
  intro:
    "A student enrolls by committing to an assignment, revises their evidence, has a teacher assess it, and, once all commitments are accepted, claims a credential and recovers their deposit.",
  steps: [
    {
      id: "commit-assignment",
      n: 1,
      actor: "Student",
      transaction: "Commit to Assignment",
      tokenDelta:
        "On first commit, mints the student's course-state token (enrollment) and records the assignment commitment in one step; later commits skip minting. A student has one submission waiting for review in each course: a commit for another module while one is waiting replaces it, and the replaced submission ends as LEFT. A recoverable course-state deposit is locked.",
      resultingState:
        "Student is enrolled in the course; the assignment commitment and the text sent with it, up to 140 characters, are on-chain.",
      buildEndpoint: "POST /api/v2/tx/course/student/assignment/commit",
      link: LIFECYCLE_LINK,
    },
    {
      id: "update-assignment",
      n: 2,
      actor: "Student",
      transaction: "Update Assignment",
      tokenDelta:
        "No mint or burn. Replaces the evidence of the submission waiting for review. It needs a waiting submission and cannot change its module.",
      resultingState:
        "The assignment commitment carries the student's revised evidence, ready for teacher assessment.",
      buildEndpoint: "POST /api/v2/tx/course/student/assignment/update",
      link: LIFECYCLE_LINK,
    },
    {
      id: "assess-assignments",
      n: 3,
      actor: "Teacher",
      transaction: "Assess Assignments",
      tokenDelta:
        "No mint or burn — records an accept or refuse decision per student in the on-chain assignment state (decisions can be batched).",
      resultingState:
        "Each assessed commitment is marked accepted or refused on-chain. Refused work can be revised and resubmitted; accepted work counts toward the credential.",
      buildEndpoint: "POST /api/v2/tx/course/teacher/assignments/assess",
      link: LIFECYCLE_LINK,
    },
    {
      id: "claim-credential",
      n: 4,
      actor: "Student",
      transaction: "Claim Course Credential",
      tokenDelta:
        "Burns the course-state (enrollment) token, records the credential in the student's global state and refunds the enrollment deposit. Nothing is minted.",
      resultingState:
        "The student's global state records the course credential; the enrollment deposit is returned.",
      buildEndpoint: "POST /api/v2/tx/course/student/credential/claim",
      link: LIFECYCLE_LINK,
    },
  ],
};
