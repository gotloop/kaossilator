import { convertCoordinates } from "./utils";

describe("convertCoordinates", () => {
  it("maps the top of the pad to full volume", () => {
    expect(convertCoordinates(0, 0, 400, 200).volume).toBe(1);
  });

  it("maps the bottom of the pad to silence", () => {
    expect(convertCoordinates(0, 200, 400, 200).volume).toBe(0);
  });

  it("maps the middle of the pad to half volume", () => {
    expect(convertCoordinates(0, 100, 400, 200).volume).toBe(0.5);
  });

  it("clamps the volume to 0..1", () => {
    expect(convertCoordinates(0, -10, 400, 200).volume).toBe(1);
    expect(convertCoordinates(0, 250, 400, 200).volume).toBe(0);
  });

  it("is silent when the pad has no height", () => {
    expect(convertCoordinates(0, 0, 400, 0).volume).toBe(0);
  });

  it("maps the pad's width to a 0..1 pitch", () => {
    expect(convertCoordinates(0, 0, 400, 200).pitch).toBe(0);
    expect(convertCoordinates(100, 0, 400, 200).pitch).toBe(0.25);
    expect(convertCoordinates(400, 0, 400, 200).pitch).toBe(1);
  });

  it("clamps the pitch to 0..1", () => {
    expect(convertCoordinates(-10, 0, 400, 200).pitch).toBe(0);
    expect(convertCoordinates(500, 0, 400, 200).pitch).toBe(1);
    expect(convertCoordinates(10, 0, 0, 200).pitch).toBe(0);
  });
});
