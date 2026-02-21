//ЦИКЛ итерация
//! 1) Цикл -  for

//? 1.  Выведи числа от 1 до 10 с помощью цикла for.

// for (let i = 1; i <= 10; i++) {
//   console.log(i);
// }

//? 2.  Выведи только чётные числа от 2 до 20.

// for (let i = 2; i <= 20; i += 2) {
//   console.log(i);
// }

//? 3. Создай массив numbers = [5, 10, 15, 20, 25].
//? С помощью for выведи каждый элемент массива.

// let numbers = [5, 10, 15, 20, 25];
// for (let i = 0; i < numbers.length; i++) {
//   console.log(numbers[i]);
// }

//? 4.  Найди сумму чисел от 1 до 5 и выведи результат:
//?  “Сумма = 15”

// let sum = 0;
// for (let i = 1; i <= 5; i++) {
//   sum += i;
// }
// console.log(sum);

//? 5.  Создай массив names = ["Алия", "Максат", "Жаныбек"].
//? Выведи сообщение: “Привет, Алия!”, “Привет, Максат!” и т.д.
//? (используй for)

// let names = ["Алия", "Максат", "Жаныбек"];
// for (let i = 0; i < names.length; i++) {
//   console.log("Привет, " + names[i] + "!");
// }

//!  2) Цикл - for...in

//? 1.  Создай объект
//? let user = { name: "Алия", age: 20, city: "Бишкек" };
//? Выведи все ключи и их значения в виде:
//?  name: Алия, age: 20, city: Бишкек

let user = { name: "Алия", age: 20, city: "Бишкек" };
for (let i in user) {
  console.log(`${i}: ${user[i]},`);
}

//? 2.  Создай массив fruits = ["apple", "banana", "orange"].
//? Выведи индексы и значения в виде:
//?  0: apple, 1: banana, 2: orange.

// let fruits = ["apple", "banana", "orange"];
// for (let i in fruits) {
//   console.log(`${i}: ${fruits[i]},`);
// }

//? 3.  Создай объект student = { name: "Максат", score: 95 }.
//? Если ключ "score" больше 90, выведи "Отличный результат!".

// let student = { name: "Максат", score: 95 };
// for (let i in student) {
//     if(student)
// }

//? 4.  Создай объект car = { brand: "BMW", color: "black", year: 2020 }.
//? Выведи строку: "Машина BMW, цвет black, год 2020" — используя for...in.

// let car = { brand: "BMW", color: "black", year: 2020 };
// for (let i )

//? 5.  Создай массив prices = [100, 200, 300].
//? С помощью for...in увеличь каждое значение на 10% и выведи новый массив.

//!  3). Цикл - for...of

//? 1.  Создай массив colors = ["red", "green", "blue"].
//? Выведи каждый цвет на новой строке.

// let colors = ["red", "green", "blue"];
// for (let i of colors) {
//   console.log(i);
// }

//? 2.  Создай массив numbers = [2, 4, 6, 8].
//? Найди сумму всех чисел, используя for...of.

// let numbers = [2, 4, 6, 8];
// let sum = 0;
// for (let number of numbers) {
//   console.log(sum + number);
// }

//? 3.  Создай массив words = ["hello", "world", "javascript"].
//? Сделай все слова с большой буквы (toUpperCase()).

// let words = ["hello", "world", "javascript"];
// for (let i of words) {
//   console.log(i.toUpperCase());
// }

//? 4.  Создай массив letters = ["a", "b", "c", "d"].
//? С помощью for...of добавь все буквы в одну строку: "abcd".

// let letters = ["a", "b", "c", "d"];
// let str = "";
// for (let i of letters) {
//   str += i;
// }
// console.log(str);

//? 5.  Создай массив students = ["Алия", "Максат", "Камила"].
//? С помощью for...of выведи сообщение:
//?  “Студент: Алия”, “Студент: Максат”, “Студент: Камила”.

// let students = ["Алия", "Максат", "Камила"];
// for (let student of students) {
//   console.log("Студент: " + student);
// }
