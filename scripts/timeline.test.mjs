import { test } from "node:test";
import assert from "node:assert/strict";
import {
  beats,
  views,
  waypoints,
  camera,
  chapterAt,
  visibility,
  end,
} from "../app/timeline.mjs";
function sample(p) {
  const pictures = views.map((v, i) => camera(p, i)).filter(Boolean);
  const visible = beats.map((s) => visibility(p, s).alpha);
  return { pictures, visible };
}
test("the storyboard keyframes remain readable and each has its destination", () => {
  assert.equal(sample(0).visible[0], 1);
  assert.equal(waypoints.length, 4);
  for (const [i, w] of waypoints.entries()) {
    assert.equal(sample(w.target).visible[i + 1], 1);
    assert.equal(chapterAt(w.target), i);
    assert.equal(camera(w.target, w.view).enter, 1);
  }
  assert.equal(sample(end).visible.at(-1), 1);
  for (const p of [21, 44, 72])
    assert.ok(sample(p).visible.every((x) => x === 0));
});
test("continuous coverage and reversible views, with no competing text", () => {
  const samples = [];
  for (let k = 0; k <= end * 100; k++) {
    const p = k / 100;
    const s = sample(p);
    assert.ok(s.pictures.length >= 1 && s.pictures.length <= 2);
    assert.ok(s.pictures.some((x) => x.enter === 1));
    assert.ok(
      s.pictures.every((x) => x.scale >= 1 && Number.isFinite(x.scale)),
    );
    assert.ok(s.visible.filter((a) => a > 0.15).length <= 1);
    samples.push(s);
  }
  for (let k = samples.length - 1; k >= 0; k--)
    assert.deepEqual(sample(k / 100), samples[k]);
});
