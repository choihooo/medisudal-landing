import test from "node:test";
import assert from "node:assert/strict";
import { setTimeout as wait } from "node:timers/promises";
import { WheelGestures } from "wheel-gestures";
import { createBookWheelStep } from "../src/book-wheel.ts";

function setup() {
  const steps = [];
  const wheel = WheelGestures({
    preventWheelAction: false,
    reverseSign: false,
  });
  wheel.on(
    "wheel",
    createBookWheelStep((direction) => steps.push(direction)),
  );
  const feed = (x, y, timeStamp, momentum = false) =>
    wheel.feedWheel({
      deltaX: x,
      deltaY: y,
      deltaMode: 0,
      timeStamp,
      momentum,
    });
  return { steps, feed };
}

test("a large continuous scroll and its momentum advance only one book", () => {
  const { steps, feed } = setup();
  feed(120, 0, 10);
  feed(600, 0, 20);
  feed(900, 0, 30);
  feed(80, 0, 40, true);
  feed(30, 0, 50, true);
  assert.deepEqual(steps, [1]);
});

test("a later gesture can advance one more book and a reverse gesture goes back one", async () => {
  const { steps, feed } = setup();
  feed(90, 0, 10);
  await wait(450);
  feed(90, 0, 500);
  feed(140, 0, 510);
  await wait(450);
  feed(-350, 0, 1000);
  feed(-500, 0, 1010);
  assert.deepEqual(steps, [1, 1, -1]);
});

test("vertical mouse-wheel scrolling also moves a single book", () => {
  const { steps, feed } = setup();
  feed(0, 120, 10);
  feed(0, 480, 20);
  assert.deepEqual(steps, [1]);
});

test("tiny accidental trackpad movement does not turn a book", () => {
  const { steps, feed } = setup();
  feed(2, 0, 10);
  feed(3, 0, 20);
  feed(2, 0, 30);
  assert.deepEqual(steps, []);
});
