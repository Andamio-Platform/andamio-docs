/**
 * course-author-operate — the Owner/Teacher path to standing up a course.
 *
 * Each step links once to the Surface 1 lifecycle; it is not re-described here.
 */

import { LIFECYCLE_LINK, type Sequence } from "@/components/protocol/sequences/types";

export const courseAuthorOperate: Sequence = {
  id: "course-author-operate",
  title: "Course · Author & operate",
  intro:
    "An owner stands up a course instance on-chain, then teachers populate it with learning modules and the owner adjusts who can teach. Each beat is a single transaction keyed on the course's policy ID.",
  steps: [
    {
      id: "create-course",
      n: 1,
      actor: "Course Owner",
      transaction: "Create Course",
      tokenDelta:
        "Mints a new course instance on-chain, registering the creator as owner. The teachers are the `teachers` list sent, or the creator alone when none is sent. Returns the course's policy ID (courseId).",
      resultingState:
        "Course instance exists on-chain with the creator as owner and its teacher list set; courseId is issued for all subsequent course operations.",
      buildEndpoint: "POST /api/v2/tx/instance/owner/course/create",
      link: LIFECYCLE_LINK,
    },
    {
      id: "manage-modules",
      n: 2,
      actor: "Teacher",
      transaction: "Manage Modules",
      tokenDelta:
        "Mints, updates, and/or burns module tokens in one batch — each module holds a list of Student Learning Targets (SLTs), and its token name is a hash of that list. Burned modules recover their UTxO deposit.",
      resultingState:
        "The course's modules are live on-chain; students can commit to them. Prerequisite chains between modules are recorded.",
      buildEndpoint: "POST /api/v2/tx/course/teacher/modules/manage",
      link: LIFECYCLE_LINK,
    },
    {
      id: "manage-teachers",
      n: 3,
      actor: "Course Owner",
      transaction: "Manage Teachers",
      tokenDelta:
        "Adds and removes teachers (`teachers_to_add`, `teachers_to_remove`). Each added teacher adds a protocol fee. Removing the last teacher burns the course's governance token, and adding a teacher to an empty list mints it again.",
      resultingState:
        "The course's teacher list is updated on-chain and mirrored to the database; only listed teachers can manage modules and assess assignments.",
      buildEndpoint: "POST /api/v2/tx/course/owner/teachers/manage",
      link: LIFECYCLE_LINK,
    },
  ],
};
