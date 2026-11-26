import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  getSlideOffset,
  getSliderSpecs,
  scheduleAutoAdvance,
  wrapSlideIndex,
} from "./sliderUtils.ts";

test("arrow navigation wraps in either direction", () => {
  assert.equal(wrapSlideIndex(-1, 24), 23);
  assert.equal(wrapSlideIndex(24, 24), 0);
  assert.equal(wrapSlideIndex(6, 24), 6);
});

test("the first and last doors remain neighbors at the ends of the list", () => {
  assert.deepEqual(
    [22, 23, 0, 1, 2].map((index) => getSlideOffset(index, 0, 24)),
    [-2, -1, 0, 1, 2],
  );
  assert.deepEqual(
    [21, 22, 23, 0, 1].map((index) => getSlideOffset(index, 23, 24)),
    [-2, -1, 0, 1, 2],
  );
});

test("autoplay advances once after four seconds", (context) => {
  context.mock.timers.enable({ apis: ["setTimeout"] });
  const advance = context.mock.fn();
  scheduleAutoAdvance(advance);

  context.mock.timers.tick(3_999);
  assert.equal(advance.mock.callCount(), 0);
  context.mock.timers.tick(1);
  assert.equal(advance.mock.callCount(), 1);
  context.mock.timers.tick(4_000);
  assert.equal(advance.mock.callCount(), 1);
});

test("manual navigation can cancel the old timer and give the new slide four seconds", (context) => {
  context.mock.timers.enable({ apis: ["setTimeout"] });
  const advance = context.mock.fn();
  const cancel = scheduleAutoAdvance(advance);

  context.mock.timers.tick(3_000);
  cancel();
  scheduleAutoAdvance(advance);
  context.mock.timers.tick(3_999);
  assert.equal(advance.mock.callCount(), 0);
  context.mock.timers.tick(1);
  assert.equal(advance.mock.callCount(), 1);
});

const testUrl = process.env.DOORS_SLIDER_TEST_URL;
const { doors } = JSON.parse(
  readFileSync(new URL("../../data/doors.json", import.meta.url), "utf8"),
);

test("the slider shortens only MDF on a solid wood frame", () => {
  const material = "  МДФ  на каркасе из МАССИВА  ";
  const specs = [
    ["Материал", material],
    ["Открывание", "распашная"],
  ];
  assert.deepEqual(getSliderSpecs({ kind: "interior", material }, specs), [
    ["Материал", "МДФ"],
    ["Открывание", "распашная"],
  ]);
  assert.equal(specs[0][1], material);

  for (const otherMaterial of ["Массив дуба", "МДФ с покрытием из шпона"]) {
    const otherSpecs = [["Материал", otherMaterial]];
    assert.deepEqual(
      getSliderSpecs({ kind: "interior", material: otherMaterial }, otherSpecs),
      [["Материал", otherMaterial]],
    );
  }
});

test("every entrance model has a lock class usable by the slider", () => {
  for (const { id, lockClass } of doors) {
    assert.ok([1, 2, 3, 4].includes(lockClass), id);
  }
});

test("the home page renders the slider with the first catalog model", { skip: !testUrl }, async () => {
  const door = doors[0];
  const response = await fetch(testUrl);
  assert.equal(response.status, 200);
  const html = await response.text();
  const section = html.match(/<section[^>]*aria-labelledby="doors-slider-heading"[\s\S]*?<\/section>/)?.[0];

  assert.ok(section, "slider section");
  assert.ok(section.includes(`alt="${door.name}"`), "catalog image");
  assert.ok(section.includes(encodeURIComponent(door.variants[0].outside.image)), "image URL");
  assert.ok(section.includes(`href="/catalog/${door.id}"`), "model link");
  assert.ok(section.includes(`класс ${door.lockClass}`), "lock class from the model");
  assert.ok(section.includes(door.priceFrom.toLocaleString("ru-RU")), "catalog price");
  assert.ok(section.includes('aria-label="Предыдущая дверь"'));
  assert.ok(section.includes('aria-label="Следующая дверь"'));
});
