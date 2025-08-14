function countDown(n) {
    if (typeof n !== "number" || !Number.isInteger(n)) {
      throw new Error("Аргумент должен быть целым числом");
    }
    if (n <= 0) {
      throw new Error("Число должно быть больше нуля");
    }
  
    const result = [];
    for (let i = n; i >= 1; i--) {
      console.log(i);
      result.push(i);
    }
    return result; // возвращаем для тестов
  }
  
  module.exports = countDown;
  