class Habit {
    id = "";
    habitName;
    completedDays = [];
    buttonCompleted = false;

    constructor(habitName) {
        this.habitName = habitName;
        this.id = crypto.randomUUID();
    }

    static addHabit(){
        let habitArray = JSON.parse(localStorage.getItem("habit"))
        if (habitArray == null){
            habitArray = new Array();
        }
        let habitlist = document.getElementById("habit-list");
        habitArray.forEach((card) => {
            if(card.buttonCompleted == false){
                habitlist.innerHTML += `
<div class="habit-card" data-id="${card.id}">
    <span class="habit-name">${card.habitName}</span>
    <div class="days-container">
        <div class="day">S</div>
        <div class="day">M</div>
        <div class="day">T</div>
        <div class="day">W</div>
        <div class="day">T</div>
        <div class="day">F</div>
        <div class="day">S</div>
    </div>
    <p class="days-streaker">0</p>
    <button class="button"></button>    
</div>
`;
            } else {
                habitlist.innerHTML += `
<div class="habit-card" data-id="${card.id}">
    <span class="habit-name">${card.habitName}</span>
    <div class="days-container">
        <div class="day">S</div>
        <div class="day">M</div>
        <div class="day">T</div>
        <div class="day">W</div>
        <div class="day">T</div>
        <div class="day">F</div>
        <div class="day">S</div>
    </div>
    <p class="days-streaker">0</p>
    <button class="button completed"></button>
</div>
`;
            }
        });
    }   
    static addHabitToLocalStorage(habit, habitArray){
        try {
            habitArray.push(habit);
        } 
        catch (err) {
            if (err instanceof TypeError){
                console.log("A")
                habitArray = new Array();
                habitArray.push(habit);
            }
        }
        localStorage.setItem("habit", JSON.stringify(habitArray))
    }

}