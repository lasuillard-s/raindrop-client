import { assertType, it } from "vitest";
import type { UpdateCurrentUserRequest, UserConfig } from "~/generated/api";

it("accepts observed navigation and nested raindrop settings in user responses", () => {
  const existing = {
    broken_level: "default",
    font_size: 0,
    last_collection: -1,
    raindrops_sort: "title",
  };

  assertType<UserConfig>(existing);
  assertType<UserConfig>({
    ...existing,
    raindrops_nested: true,
    raindrops_group: false,
    nav_highlights: true,
    nav_important: false,
    nav_reminder: true,
    nav_counts: false,
  });

  assertType<UpdateCurrentUserRequest>({
    config: {
      ...existing,
      // @ts-expect-error This setting was observed in responses only.
      raindrops_nested: true,
    },
  });
});
