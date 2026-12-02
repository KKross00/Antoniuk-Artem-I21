// Завдання 1
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Завдання 2
let i = 10;

while (i >= 1) {
    console.log(i);
    i--;
}

console.log("Старт!");

// Завдання 3
for (let i = 2; i <= 20; i += 2) {
    console.log(i);
}

// Завдання 4
let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum += i;
}

console.log("Сума:", sum);

// Завдання 5
for (let i = 1; i <= 10; i++) {
    console.log(`5 × ${i} = ${5 * i}`);
}

// Завдання 6
let word = "JavaScript";

for (let letter of word) {
    console.log(letter);
}

// Завдання 7
for (let i = 1; i <= 20; i++) {
    if (i === 6) {
        break;
    }

    console.log(i);
}