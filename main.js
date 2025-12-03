
let portfolio = {
    fullName: "Калиничев Александр Николаевич", 
    age: 34, 
    jobTitle: "Начинающий веб-разработчик",
    skills: {
        html: true,
        css: true,
        js: false
    }
};

portfolio.introduce = function() {
    alert(`Привет! Меня зовут ${this.fullName}, мне ${this.age} года, и я ${this.jobTitle}.`);
};

portfolio.introduce();

portfolio.experienceYears = 0;

for (let key in portfolio) {
    console.log(`${key}: ${portfolio[key]}`);
}