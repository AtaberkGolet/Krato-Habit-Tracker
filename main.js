let habitArray = JSON.parse(localStorage.getItem("habit"));

function tickOnClick(event) {
    habitID = event.currentTarget.parentElement.dataset.id;
    const habit = habitArray.find(({id}) => id == habitID);
    var position = habitArray.indexOf(habit);
    var today = new Date();
    var dd = String(today.getDate()).padStart(2, '0');
    var mm = String(today.getMonth() + 1).padStart(2, '0');
    var yyyy = today.getFullYear();
    todaysDate = yyyy + "-" + mm + "-" + dd;
    var isDate = false;
    habit.completedDays.forEach(element => {
        if(element == todaysDate){
            isDate = true;
        }
    });
    if(isDate){
        habit.completedDays = habit.completedDays.filter(element => element !== todaysDate);
    } else {
        habit.completedDays.push(yyyy + "-" + mm + "-" + dd);
    }
    habitArray[position] = habit;
    Habit.updatedLocalStorage(habitArray);
    syncTodayButton(event.currentTarget, habit, todaysDate);
}

function markButton() {
    let list = document.querySelectorAll(".button")
    list.forEach((btn) => 
        btn.addEventListener("click", tickOnClick))
}

function forwardURL(event) {
    if(event.target.closest(".button")){
        return
    }
    id = event.currentTarget.dataset.id;
    window.location.href = "details.html?id=" + id;
}

function habitListener() {
    let list = document.querySelectorAll(".habit-card")
    list.forEach((habit) => 
        habit.addEventListener("click", forwardURL))
}

function syncTodayButton(btn, habit, todaysDate) {
    const isToday = habit.completedDays.includes(todaysDate);
    btn.classList.toggle("completed", isToday);
}

Habit.addHabit();
markButton();
habitListener();