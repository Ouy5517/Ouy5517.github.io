import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  architectureStages,
  heroConstellationModes,
  profile,
  researchPillars,
  techStack,
} from "../src/content/research.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

test("exports complete embodied AI profile, 3 research pillars, 4 pipeline stages, and 3 tech domains", () => {
  assert.equal(profile.handle, "Ouy5517");
  assert.equal(profile.alias, "咕咕嘎嘎");
  assert.equal(profile.email, "2081992898@qq.com");
  assert.equal(heroConstellationModes.length, 3);
  assert.deepEqual(
    heroConstellationModes.map((mode) => mode.id),
    ["brain", "humanoid", "manifold"],
  );
  assert.equal(researchPillars.length, 3);
  assert.equal(architectureStages.length, 4);
  assert.equal(techStack.length, 3);
});

test("every simulation media asset referenced in research.js exists in public/assets/research", () => {
  const mediaItems = researchPillars.flatMap((pillar) => pillar.media);
  assert.equal(mediaItems.length, 11);
  for (const item of mediaItems) {
    assert.match(item.src, /^\/assets\/research\//);
    const absolutePath = path.join(root, "public", item.src.replace(/^\//, ""));
    assert.ok(fs.existsSync(absolutePath), `missing media asset: ${item.src}`);
    assert.ok(fs.statSync(absolutePath).size > 10_000, `media asset looks empty: ${item.src}`);
  }
});
