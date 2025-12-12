import { test, expect } from "vitest";
import { Button } from "my-lib";
import "my-lib/styles.css";

test("it works", () => {
  expect(Button).toBeDefined();
});
