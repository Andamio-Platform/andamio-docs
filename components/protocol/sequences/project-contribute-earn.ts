/**
 * project-contribute-earn — the Contributor path from committing to a task to
 * claiming a reward credential.
 *
 * Symmetric to course-learn-earn. Each step links once to the Surface 1
 * lifecycle; it is not re-described here.
 */

import { LIFECYCLE_LINK, type Sequence } from "@/components/protocol/sequences/types";

export const projectContributeEarn: Sequence = {
  id: "project-contribute-earn",
  title: "Project · Contribute & earn",
  intro:
    "A contributor commits to a task with their evidence (joining the project on first commit), may update or withdraw it, has a manager assess it, and claims a credential and their rewards.",
  steps: [
    {
      id: "commit-task",
      n: 1,
      actor: "Contributor",
      transaction: "Commit to Task",
      tokenDelta:
        "On first commit, mints the contributor-state token (joins the project) and records the task commitment in one step; later commits skip minting. A recoverable contributor-state deposit is locked. The task's reward moves from the treasury into the contributor's state, and the task leaves the treasury, so no one else can commit to it. A later commit releases any reward accepted since the last one, less the reward fee (5% by default).",
      resultingState:
        "Contributor has joined the project; the task commitment with its evidence is on-chain and linked to the task.",
      buildEndpoint: "POST /api/v2/tx/project/contributor/task/commit",
      link: LIFECYCLE_LINK,
    },
    {
      id: "submit-task-work",
      n: 2,
      actor: "Contributor",
      transaction: "Task Action",
      tokenDelta:
        "Optional. With `project_info`, replaces the evidence given at commit, which must differ. Without it, the contributor leaves the task and the reward returns to the treasury.",
      resultingState:
        "The updated evidence is on-chain for the manager to assess, or the contributor has left the task.",
      buildEndpoint: "POST /api/v2/tx/project/contributor/task/action",
      link: LIFECYCLE_LINK,
    },
    {
      id: "assess-tasks",
      n: 3,
      actor: "Manager",
      transaction: "Assess Tasks",
      tokenDelta:
        "No mint or burn. Records one of three outcomes on each contributor's contributor-state UTxO, which has held the task reward since commit (decisions can be batched). accept: the reward stays with the contributor, to claim. refuse: the evidence is cleared and the contributor can submit again with Task Action. deny: the reward returns to the treasury.",
      resultingState:
        "Each submission is accepted, refused or denied on-chain; accepted contributors can claim their credential and reward.",
      buildEndpoint: "POST /api/v2/tx/project/manager/tasks/assess",
      link: LIFECYCLE_LINK,
    },
    {
      id: "claim-credential",
      n: 4,
      actor: "Contributor",
      transaction: "Claim Project Credential",
      tokenDelta:
        "Burns the contributor-state token and records the project credential in the contributor's global state. Nothing is minted to the wallet. Releases every reward accepted since the last claim, less the reward fee (5% by default), and the state deposit.",
      resultingState:
        "The contributor's global state records the project credential. Their rewards and deposit are released.",
      buildEndpoint: "POST /api/v2/tx/project/contributor/credential/claim",
      link: LIFECYCLE_LINK,
    },
  ],
};
