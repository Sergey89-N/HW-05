const countDown = require("./countDown");

describe("countDown", () => {
  test("успешный случай: countDown(3) → [3, 2, 1]", () => {
    const spy = jest.spyOn(console, "log").mockImplementation(() => {});
    expect(countDown(3)).toEqual([3, 2, 1]);
    expect(spy).toHaveBeenCalledTimes(3);
    spy.mockRestore();
  });

  test("граничный случай: countDown(1) → [1]", () => {
    const spy = jest.spyOn(console, "log").mockImplementation(() => {});
    expect(countDown(1)).toEqual([1]);
    expect(spy).toHaveBeenCalledTimes(1);
    spy.mockRestore();
  });

  test("ошибка: аргумент — строка", () => {
    expect(() => countDown("3")).toThrow("Аргумент должен быть целым числом");
  });

  test("ошибка: дробное число", () => {
    expect(() => countDown(2.5)).toThrow("Аргумент должен быть целым числом");
  });

  test("ошибка: n <= 0", () => {
    expect(() => countDown(0)).toThrow("Число должно быть больше нуля");
    expect(() => countDown(-2)).toThrow("Число должно быть больше нуля");
  });
});
