
let tasks = [];

tasks.push("Выучить массивы");
tasks.push("Сделать ДЗ");
tasks.push("Погулять");

console.log("Первое дело:", tasks[0]);
console.log("Последнее дело:", tasks[tasks.length - 1]);

tasks.shift();

tasks.pop();

console.log("Итоговый массив:", tasks);
console.log("Длина массива:", tasks.length);