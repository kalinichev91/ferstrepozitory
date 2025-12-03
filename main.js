
let hunger = 55; 
let happiness = 45; 
let health = 50; 

function displayMenu() {
    console.log(`Ваш питомец:
Голод: ${hunger}
Счастье: ${happiness}
Здоровье: ${health}

Чем займемся?
1. Кормить
2. Играть
3. Уложить спать
4. Выход`);1
}

function randomInRange(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

let running = true;
while (running) {
    displayMenu();
    let choice = prompt("Выберите действие (1-4):");
    switch (choice) {
        case '1': 
            let feedAmount = randomInRange(10, 15);
            hunger -= feedAmount;
            happiness -= 5;
            console.log(`Вы покормили питомца. Голод уменьшен на ${feedAmount}, счастье уменьшено на 5.`);
            break;
        case '2': 
            let playAmount = randomInRange(10, 15);
            happiness += playAmount;
            hunger += 5;
            console.log(`Вы поиграли с питомцем. Счастье увеличено на ${playAmount}, голод увеличен на 5.`);
            break;
        case '3': 
            let sleepAmount = randomInRange(15, 20);
            health += sleepAmount;
            hunger += 5;
            console.log(`Вы уложили питомца спать. Здоровье увеличено на ${sleepAmount}, голод увеличен на 5.`);
            break;
        case '4': 
            console.log("Выход из игры.");
            running = false;
            break;
        default:
            console.log("Неверный выбор. Попробуйте снова.");
            continue; 
    }
    
    hunger += 5;
    happiness -= 5;
    health -= 5;
    
    hunger = Math.max(0, Math.min(100, hunger));
    happiness = Math.max(0, Math.min(100, happiness));
    health = Math.max(0, Math.min(100, health));
    
    if (hunger >= 100 || happiness <= 0 || health <= 0) {
        console.log("Игра окончена! Ваш питомец не выжил.");
        running = false;
    }
}











