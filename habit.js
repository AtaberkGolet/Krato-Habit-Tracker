class Habit {
    id = "";
    habitName;
    completedDays = [];

    constructor(habitName) {
        this.habitName = habitName;
        this.id = crypto.randomUUID();
    }

    static addHabit(){
        var today = new Date();
        var dd = String(today.getDate()).padStart(2, '0');
        var mm = String(today.getMonth() + 1).padStart(2, '0');
        var yyyy = today.getFullYear();
        var todaysDate = yyyy + "-" + mm + "-" + dd;
        let habitArray = JSON.parse(localStorage.getItem("habit"))
        if (habitArray == null){
            habitArray = new Array();
        }
        let habitlist = document.getElementById("habit-list");
        habitArray.forEach((card) => {
            var isTodayDone = card.completedDays.includes(todaysDate)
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
    <button class="button ${isTodayDone ? "completed" : ""}"></button>    
</div>
`;
        });
    }   
    static addHabitToLocalStorage(habit, habitArray){
        try {
            habitArray.push(habit);
        } 
        catch (err) {
            if (err instanceof TypeError){
                habitArray = new Array();
                habitArray.push(habit);
            }
        }
        localStorage.setItem("habit", JSON.stringify(habitArray))
    }

    static updatedLocalStorage(habitArray){
        localStorage.setItem("habit", JSON.stringify(habitArray))
    }
}