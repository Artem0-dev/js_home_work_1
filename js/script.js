//***1***
// Робота зі змінними
// Оголосіть дві змінні: name та city.
// Присвойте значення "Іван" змінній name.
// Скопіюйте значення зі змінної name в city.
// Виведіть значення змінної city, використовуючи функцію console.log (яка повинна показати “Іван”).

// let name = "Ivan";
// let city = name;
// console.log(city);

//***2***
//Який буде результат виконання скрипта?
// let name = "Olga";
// console.log(`привіт ${1}`); // Привіт 1 тобто у ${задається значення 1}
// console.log(`привіт ${"name"}`); // Привіт name тобто у ${задається значення name як текст}
// console.log(`привіт ${name}`); // Привіт Olga тобто працює коректно

//***3***
//Видобути число зі змінних
// let a = "5";
// let b = "13cvb";
// let c = "12.9sxdcfgv";
//  вивести в консоль тип

// console.log(`Тип а: ${typeof a}, Тип b: ${typeof a}, Тип c: ${typeof c}`);

//***4***
//Зробіть, щоб 0.1 + 0.2 = 0.3

// let a = 0.1;
// let b = 0.2;

// let c = (a * 10 + b * 10) / 10;
// console.log(c);

//***5**
//Поверніть найбільше число с набору 20, 10, 50, 40
// let num1 = 10;
// let num2 = 20;
// let num3 = 40;
// let num4 = 50;

// console.log(`Максимальне число: ${Math.max(num1, num2, num3, num4)}`);

//***6**
//Поверніть випадкове число в діапазоні від 2 до 4

// console.log(Math.random() * (4 - 2) + 2);

//***7**
//дізнатись довжину message
// const message = "Welcome to Bahamas!";
// console.log(message.length);

//***8**
//вивести в консоль message  великими літерами
// const message = "Welcome to Bahamas!";
// console.log(message.toUpperCase());

//***9**
// створити пустий об*єкт
// додати туди ім*я, вік і місто
// вивести результат в консоль
// видалити місто
// додати буль з ключем: like flowers
// вивести результат в консоль

// let user = {};
// user.name = "Artem";
// user.age = 25;
// user.city = "Odesa";
// console.log(user);

// delete user.city;
// user["like flowers"] = true;
// console.log(user);

//***10**
// За допомогою циклу  “for…in” вивести в консоль ключі і значення об*єкта

// let user = {};
// user.name = "Artem";
// user.age = 25;
// user.city = "Odesa";
// console.log(user);

// delete user.city;
// user["like flowers"] = true;
// console.log(user);

// for (key in user) {
//   console.log(`${key}: ${user[key]}`);
// }
