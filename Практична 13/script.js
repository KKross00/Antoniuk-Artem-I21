// Завдання 1

{
let n = Number(prompt("Введіть число"));

if (!Number.isInteger(n)) {
    console.log("Потрібно ввести ціле число");
} else if (n % 2 === 0) {
    console.log(`Число ${n} парне`);
} else {
    console.log(`Число ${n} непарне`);
}
}

// Завдання 2

{
let n = Number(prompt("Введіть число"));

if (n > 0) {
    console.log(`Число ${n} додатне`);
} else if (n < 0) {
    console.log(`Число ${n} від'ємне`);
} else {
    console.log("Це нуль");
}
}
// Завдання 3
{
let a = Number(prompt("Перше число"));
let b = Number(prompt("Друге число"));

if (a > b) {
    console.log(`Більше число: ${a}`);
} else if (b > a) {
    console.log(`Більше число: ${b}`);
} else {
    console.log("Числа рівні");
}
}

// Завдання 4
{
let mark = Number(prompt("Оцінка"));

if (!Number.isInteger(mark) || mark < 1 || mark > 12) {
    console.log("Оцінка має бути цілим числом від 1 до 12");
} else if (mark <= 3) {
    console.log("Початковий рівень");
} else if (mark <= 6) {
    console.log("Середній рівень");
} else if (mark <= 9) {
    console.log("Достатній рівень");
} else {
    console.log("Високий рівень");
}
}

// Завдання 5
{
let month = Number(prompt("Номер місяця"));

if (month === 12 || month === 1 || month === 2) {
    console.log("Зима");
} else if (month >= 3 && month <= 5) {
    console.log("Весна");
} else if (month >= 6 && month <= 8) {
    console.log("Літо");
} else if (month >= 9 && month <= 11) {
    console.log("Осінь");
} else {
    console.log("Такого місяця немає");
}
}

// Завдання 6
{
let t = Number(prompt("Температура"));

if (t < -10) {
    console.log("Дуже холодно, краще залишитися вдома");
} else if (t <= 0) {
    console.log("Зимова куртка, шапка й рукавиці");
} else if (t <= 10) {
    console.log("Демісезонна куртка");
} else if (t <= 20) {
    console.log("Светр або вітровка");
} else {
    console.log("Футболка");
}
}

// Завдання 7
{
let year = Number(prompt("Введіть рік"));

const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;

if (isLeap) {
    console.log(`${year} — високосний рік`);
} else {
    console.log(`${year} — звичайний рік`);
}
}
// Завдання 8
{
let age = Number(prompt("Ваш вік"));
let weekend = confirm("Сьогодні вихідний?");
let student = confirm("Ви студент?");

let price = weekend ? 200 : 150;

if (age < 6) {
    price = 0;
} else if ((age >= 6 && age <= 17) || age >= 60) {
    price *= 0.7;
} else if (student) {
    price *= 0.8;
}

console.log(`Ціна квитка: ${price} грн`);
}

// Завдання 9
{
const login = "student";
const password = "js2026";

let userLogin = prompt("Логін");

if (userLogin === null) {
    console.log("Вхід скасовано");
} else if (userLogin.trim() === "") {
    console.log("Логін не може бути порожнім");
} else if (userLogin.trim().toLowerCase() !== login) {
    console.log("Користувача не знайдено");
} else {

    let userPassword = prompt("Пароль");

    if (userPassword === password) {
        console.log("Вітаємо, student!");
    } else {
        console.log("Неправильний пароль");
    }
}
} 
// Завдання 12
{
const age = 75;

if (age >= 18 && age <= 60) {
    console.log("Робочий вік");
}
}

{
let role = "user";

if (role === "admin") {
    console.log("Панель адміністратора");
}
}
{
let role = "user";

if (role === "admin") {
    console.log("Панель адміністратора");
}
}