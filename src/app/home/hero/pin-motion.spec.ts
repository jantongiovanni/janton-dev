import { ChipBox, PinMotion, pullOf, REACH, startPinMotion } from './pin-motion';

describe('pullOf', () => {
  const chip: ChipBox = { x: 200, y: 100, hw: 50, hh: 15 };

  it('leaves a chip alone when the mouse is out of reach', () => {
    const { near, tx, ty } = pullOf(chip, chip.x + chip.hw + REACH, chip.y);
    expect([near, tx, ty]).toEqual([0, 0, 0]);
  });

  it('raises a chip more the closer the mouse is, the same from every side', () => {
    const right = pullOf(chip, chip.x + chip.hw + 40, chip.y);
    const below = pullOf(chip, chip.x, chip.y + chip.hh + 40);
    expect(right.near).toBeCloseTo(below.near);
    expect(right.near).toBeGreaterThan(pullOf(chip, chip.x + chip.hw + 80, chip.y).near);
    expect(pullOf(chip, chip.x + 30, chip.y).near).toBe(1);
  });

  it('leans toward the mouse, and lies flat under it', () => {
    const corner = pullOf(chip, chip.x + 70, chip.y - 30);
    expect(corner.tx).toBeGreaterThan(0);
    expect(corner.ty).toBeLessThan(0);
    const middle = pullOf(chip, chip.x, chip.y);
    expect([middle.near, middle.tx, middle.ty]).toEqual([1, 0, 0]);
  });

  it('lights the side of the border that faces the mouse', () => {
    const { gx, gy } = pullOf(chip, chip.x - 90, chip.y);
    expect(gx).toBe(-6);
    expect(gy).toBe(chip.hh);
  });
});

describe('startPinMotion', () => {
  let map: HTMLElement;
  let motion: PinMotion;
  const near = () => Number((map.firstElementChild as HTMLElement).style.getPropertyValue('--near'));
  const until = async (done: () => boolean) => {
    for (let i = 0; i < 100 && !done(); i++) await new Promise((r) => setTimeout(r, 20));
  };

  beforeEach(() => {
    map = document.createElement('div');
    map.style.cssText = 'position: relative; width: 600px; height: 400px';
    map.innerHTML =
      '<a class="jd-pin" style="position: absolute; left: 100px; top: 100px">' +
      '<span class="jd-pin-chip" style="display: block; width: 100px; height: 30px"></span></a>';
    document.body.append(map);
    motion = startPinMotion(map);
  });

  afterEach(() => {
    motion.stop();
    map.remove();
  });

  it('raises a chip under the mouse and lays it back down', async () => {
    motion.pointer(150, 115);
    await until(() => near() === 1);
    expect(near()).toBe(1);
    motion.pointer(null);
    await until(() => near() === 0);
    expect(near()).toBe(0);
  });
});
