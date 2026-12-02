import type { WheelEventState } from "wheel-gestures";

/** Turn one book per gesture; wheel-gestures owns phase and momentum detection. */
export function createBookWheelStep(onStep: (direction: -1 | 1) => void) {
  let consumed = false;
  return (event: WheelEventState) => {
    if (event.isStart) consumed = false;
    if (consumed || event.isEnding || event.isMomentum) return;
    const [x, y] = event.axisMovement;
    const movement = Math.abs(x) > Math.abs(y) ? x : y;
    if (Math.abs(movement) < 18) return;
    consumed = true;
    onStep(movement > 0 ? 1 : -1);
  };
}
