/**
 * onboarding — the single transaction every Andamio participant runs first.
 *
 * The generic build → sign → submit → register → confirm
 * lifecycle is NOT repeated here — each step links once to Surface 1.
 */

import { LIFECYCLE_LINK, type Sequence } from "@/components/protocol/sequences/types";

export const onboarding: Sequence = {
  id: "onboarding",
  title: "Onboarding — mint an access token",
  intro:
    "Minting an access token is the entry point for all participation in Andamio. Any user who wants to interact with courses, projects, or any other on-chain feature must first mint an access token tied to a unique alias.",
  steps: [
    {
      id: "mint-access-token",
      n: 1,
      actor: "Any user",
      transaction: "Mint Access Token",
      tokenDelta:
        "Mints three tokens: the user token (`u` + alias) to the user's wallet, the global-state token (`g` + alias) to the global-state address, where it holds the user's record, and a node in the on-chain alias list, which keeps every alias unique. Pays the access-token fee to the protocol treasury.",
      resultingState:
        "The user holds an access token under a unique alias, recorded on-chain. They can now create courses or projects and join either as a participant.",
      buildEndpoint: "POST /api/v2/tx/global/user/access-token/mint",
      link: LIFECYCLE_LINK,
    },
  ],
};
