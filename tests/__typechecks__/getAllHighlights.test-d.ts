import { assertType, it } from "vitest";
import type { GetAllHighlightsResponse } from "~/generated/api";

it("getAllHighlights", () => {
  assertType<GetAllHighlightsResponse>({
    result: true,
    items: [
      {
        link: "https://raindrop.io",
        title: "getAllHighlights",
        tags: [],
        _id: "6b1a4eb82b4e891dd6edcbcb",
        text: "ignore",
        note: "",
        created: "2026-12-10T07:03:20.427Z",
        raindropRef: 1961848642,
      },
    ],
    count: 1,
  });
});
