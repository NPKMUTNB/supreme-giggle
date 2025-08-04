// Calculator.test.js
import Calculator from '../Calculator';

describe('Calculator', () => {
  let calc;
  beforeEach(() => {
    calc = new Calculator();
  });

  test('adds numbers', () => {
    expect(calc.add(2, 3)).toBe(5);
  });

  test('subtracts numbers', () => {
    expect(calc.subtract(5, 2)).toBe(3);
  });

  test('multiplies numbers', () => {
    expect(calc.multiply(3, 4)).toBe(12);
  });

  test('divides numbers', () => {
    expect(calc.divide(10, 2)).toBe(5);
  });

  test('throws on division by zero', () => {
    expect(() => calc.divide(5, 0)).toThrow('Division by zero');
  });
});
