import test from "node:test";
import assert from "node:assert/strict";
import { extractKeyValuePairs, mergeExtractedData } from "../extractor";

test("extractKeyValuePairs parses colon separated lines", () => {
  const text = `Name: Alex Doe\nEmail: alex@example.com\nRole: Developer`;

  const result = extractKeyValuePairs(text);

  assert.deepEqual(result, {
    name: "Alex Doe",
    email: "alex@example.com",
    role: "Developer"
  });
});

test("extractKeyValuePairs groups duplicated keys", () => {
  const text = `Skill: TypeScript\nSkill: Node.js`;

  const result = extractKeyValuePairs(text);

  assert.deepEqual(result, {
    skill: ["TypeScript", "Node.js"]
  });
});

test("mergeExtractedData merges values from multiple parts", () => {
  const result = mergeExtractedData(
    { name: "Alex", skill: "TypeScript" },
    { skill: "Node.js", role: "Engineer" }
  );

  assert.deepEqual(result, {
    name: "Alex",
    skill: ["TypeScript", "Node.js"],
    role: "Engineer"
  });
});
