// 'use strict'
// 1) Реалізувати функцію isWorkingAgePerson, яка буде перевіряти, чи працездатного людина віку (наприклад, від 16 до 64).
// Функція приймає в якості параметра вік людини і повертає значення булевого типу.
/**
 * @param {number} age
 * @returns {boolean} true/false
 * 
 */
function isWorkingAgePerson( age) {    
    return age >= 16 && age <= 64; 
}
console.log(isWorkingAgePerson(20));
console.log(isWorkingAgePerson(4));  
console.log(isWorkingAgePerson(88)); 


// 2) Реалізувати функцію checkMultiplicity, яка приймає два числа і перевіряє, чи ділиться перше на друге націло (без залишку):

// Функція має повертати булеве значення: true, якщо ділиться без залишку, false - не ділиться без залишку.
// Примітка: використати оператор знаходження залишку від ділення %.
/**
 * @param {number} a
 * @param {number} b
 * @returns {boolean} true/false
 */


function checkMultiplicity(a, b) {
    return a % b == 0;
}
console.log(checkMultiplicity(25, 5)); 
console.log(checkMultiplicity(15, 3)) 
console.log(checkMultiplicity(15, 5)) 
console.log(checkMultiplicity(15, 4)) 

// 3) Перевірка можливості існування трикутника.
// Реалізувати функцію, яка приймає довжини трикутника; функція повертає true, якщо трикутник можливий, і false, якщо ні (див. умови існування трикутника, наприклад https://zkan.com.ua/rizne/jak-pereviriti-chi-isnue-trikutnik.html).
/**
 * 
 * @param {number} a 
 * @param {number} b 
 * @param {number} c 
 * @returns {boolean} true/false 
 */

function isTrianglePossible(a, b, c) {
const maxNum = Math.max(a, b, c);
return (a + b + c - maxNum) > maxNum;    
}   
console.log(isTrianglePossible(3, 4, 5)); 
console.log(isTrianglePossible(1, 2, 3));
console.log(isTrianglePossible(10, 2, 3));
console.log(isTrianglePossible(5, 5, 5));   
console.log(isTrianglePossible(0, 4, 5));
console.log(isTrianglePossible(-3, 4, 5));
// 4) Реалізувати функції розрахунку площі (або поверхні) наступної фігури (тіла): трикутника, прямокутника (або конуса, паралелепіпеда) в залежності від переданих розмірів фігури. Функція повинна повернути обчислене значення. Мінімум для однієї фігури на вибір.

// Наприклад, для розрахунку площі квадрата функція має приймати довжину сторони, а площі прямокутника -- довжини двох сторін.
/**
 * 
 * @param {number} a 
 * @param {number} b 
 * @param {number} c 
 * @param {number} h 
 * @param {number} r 
 * @param {string} figure 
 * @returns {string}
 */

function area(a, b, c, h, r, figure = 'parallelepiped') {
  if (a != null && b != null && c == null && h == null && r == null)
    return `Прямокутник: ${a * b}`

  if (r != null && h != null && a == null && b == null && c == null)
    return `Конус: ${Math.PI * r * (r + Math.sqrt(h ** 2 + r ** 2))}`
  if (r != null && a == null && b == null && c == null && h == null)
    return `Круг: ${Math.PI * r ** 2}`

  if (figure == 'triangle') {
    if (a != null && b != null && c != null && h == null && r == null) {
      const p = (a + b + c) / 2
      return `Трикутник: ${Math.sqrt(p * (p - a) * (p - b) * (p - c))}`
    }
  }

  if (figure == 'parallelepiped') {
    if (a != null && b != null && c != null && h == null && r == null)
      return `Паралелепіпед: ${2 * (a * b + a * c + b * c)}`
  }
  return 'Невірні дані'

}
console.log(area(5, 10))
console.log(area(null, null, null, 4, 3))
console.log(area(null, null, null, null, 3))
console.log(area(3, 4, 5, null, null, 'triangle'))
console.log(area(3, 4, 5, null, null, 'parallelepiped'))


// 5) *Реалізувати функцію, яка приймає число і повертає булеве значення, чи воно просте (просте число ділитися без залишку тільки на себе і на одиницю).
/**
 * 
 * @param {number} num 
 * @returns {boolean} true/false
 */

function isPrime(num) {
  if (num <= 1) return false

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false
  }
  return true
}

console.log(isPrime(1))
console.log(isPrime(2))
console.log(isPrime(3))
console.log(isPrime(10))
console.log(isPrime(13))
console.log(isPrime(25))
console.log(isPrime(-3))
// 7) 2 функції на вибір з завдань вище реалізувати у форматі функціонального виразу (function expression), інші у формі оголошення функції (function declaration).


/**
 * 
 * @param {number} age 
 * @returns {boolean} rtue/false
 */
// Anonymous function expression
const isWorkAge = function( age) {    
    return age >= 16 && age <= 64; 
}
console.log(isWorkAge(20));

const isWorkAge1 = ( age) => {    
    return age >= 16 && age <= 64; 
}
console.log(isWorkAge(20));


/**
 * 
 * @param {number} num 
 * @returns {boolean}
 */

const isPrime1 = num => {
  if (num <= 1) return false

  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false
  }
  return true
}

console.log(isPrime1(20));
