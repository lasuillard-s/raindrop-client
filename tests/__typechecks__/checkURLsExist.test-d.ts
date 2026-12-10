import { assertType, it } from "vitest";
import type { CheckURLsExistResponse } from "~/generated/api";

it("checkURLsExist", () => {
  assertType<CheckURLsExistResponse>({
    result: true,
    ids: [1961849104],
    duplicates: [{ link: "https://raindrop.com", _id: 1961849104 }],
    id: 1961849104,
  });
});
