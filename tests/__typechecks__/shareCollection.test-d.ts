import { assertType, it } from "vitest";
import type { ShareCollectionResponse } from "~/generated/api";

it("shareCollection", () => {
  assertType<ShareCollectionResponse>({
    result: true,
    token: "<REDACTED>",
    link: "https://app.raindrop.io/join/ef4d4fb1-def0-427e-955b-8c2f0e7d052f",
  });
});
