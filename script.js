    let workTime = 25*60; 
    let breakTime = 5*60; 
    let longBreakTime = 15*60; 
    let timer = workTime;
    let originalTime = workTime;
    let interval;
    let secondsCounter = 0;
    let isRunning = false;
    let isWorkMode = true;
    let sessions = 1;

    const timerDisplay = document.getElementById("timer");
    const modeDisplay = document.getElementById("mode");
    const sessionDisplay = document.getElementById("session");
    const startBtn = document.getElementById("start");
    const pauseBtn = document.getElementById("pause");
    const resetBtn = document.getElementById("reset");
    const breakMusic = new Audio("soul-piano.mp3");
    const clickSound = new Audio("cute-sound.mp3");

    let totalWorkTime = 0;
    let sessionCount = 0;
    

    if (localStorage.getItem('totalWorkTime')) {
        totalWorkTime = parseInt(localStorage.getItem('totalWorkTime'));
    }
    if (localStorage.getItem('sessionCount')) {
        sessionCount = parseInt(localStorage.getItem('sessionCount'));
    }
    updateStats();
    
    function updateStats() {
        document.getElementById("totalTime").textContent = `Total Work Time: ${totalWorkTime} mins`;
        document.getElementById("sessionCount").textContent = `Sessions Completed: ${sessionCount}`;
    }
    

    function updateTimer() {
        let min = Math.floor(timer / 60);
        let sec = timer % 60;
        timerDisplay.textContent = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
    }
    function startTimer() {
        if (isRunning) return;
        clickSound.play();

    
        startBtn.classList.add("active-glow");
        setTimeout(() => {
            startBtn.classList.remove("active-glow");
        }, 500);

        isRunning = true;

        interval = setInterval(() => {
            timer--;
            updateTimer();
            updateDuck();

            if (isWorkMode) {
                secondsCounter++;
                if (secondsCounter >= 60) {
                    totalWorkTime++;
                    secondsCounter = 0;
                    localStorage.setItem('totalWorkTime', totalWorkTime);
                    updateStats();
                }
            }
            


            if (timer <= 0) {
                clearInterval(interval);
                isRunning = false;
                breakMusic.pause();
                breakMusic.currentTime = 0;

                if (isWorkMode) {
                    sessions++;


                    sessionCount++;
    

                    localStorage.setItem('totalWorkTime', totalWorkTime);
                    localStorage.setItem('sessionCount', sessionCount);
                    updateStats();

                    if (sessions <= 4) {
                        timer = breakTime;
                        originalTime = breakTime;
                        modeDisplay.textContent = "Break Time";
                        updateColors();
                        breakMusic.play();  
                    }
                    if (sessions === 5) {
                        timer = longBreakTime;
                        modeDisplay.textContent = "Long Break Time";
                        updateColors();
                        breakMusic.play(); 
                    }
                } else {
                    timer = workTime;
                    originalTime = workTime; 
                    modeDisplay.textContent = "Work Time";
                }

                if (sessions > 4) sessions = 1;

                sessionDisplay.textContent = `🍓 Session ${sessions} of 4`;



                isWorkMode = !isWorkMode;
                updateTimer();
                startTimer();
            }
        }, 1000);
    }


    function pauseTimer() {
        clickSound.play();
        clearInterval(interval);
        isRunning = false;
        startBtn.classList.remove("active-glow");
        breakMusic.pause();
    }

    function resetTimer() {
        clickSound.play();
        clearInterval(interval);
        originalTime = workTime;
        isRunning = false;
        sessions = 1;
        isWorkMode = true;
        timer = workTime;
        startBtn.classList.remove("active-glow");
        sessionDisplay.textContent = `🍓 Session 1 of 4`;
        modeDisplay.textContent = "Work Time";
        updateColors();
        updateTimer();
        updateDuck();
        breakMusic.pause();
        breakMusic.currentTime = 0;
        totalWorkTime = 0;
        sessionCount = 0;
        localStorage.setItem('totalWorkTime', totalWorkTime);
        localStorage.setItem('sessionCount', sessionCount);
        updateStats();

    }

    startBtn.addEventListener("click", startTimer);
    pauseBtn.addEventListener("click", pauseTimer);
    resetBtn.addEventListener("click", resetTimer);

    updateTimer();

    function updateDuck() {
        const maxDuckDistance = window.innerWidth - 200;
    
        if (isWorkMode) {
            const percentComplete = (originalTime - timer) / originalTime;
            duck.style.left = `${percentComplete * maxDuckDistance}px`;
        } else {
            const percentComplete = (originalTime - timer) / originalTime;
       
            duck.style.left = `${(1 - percentComplete) * maxDuckDistance}px`;
        }
    }
    

    function updateColors() {
        if (isWorkMode) {
            document.body.style.setProperty('--main-color', '#ffa07a');
            
        } else {
            document.body.style.setProperty('--main-color', '#ff8b7b');
        }
    }


const addBtn = document.getElementById("add-todo");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");


document.addEventListener("DOMContentLoaded", () => {
    const savedTodos = JSON.parse(localStorage.getItem("todos")) || [];
    savedTodos.forEach(task => {
        createTodo(task);
    });
});

addBtn.addEventListener("click", () => {
    const task = todoInput.value.trim();
    if (task !== "") {
        createTodo(task);
        saveTodo(task);
        todoInput.value = "";
    }
});

function createTodo(task) {
    const li = document.createElement("li");
    li.textContent = task;

    li.addEventListener("click", () => {
        li.remove();
        removeTodo(task);
    });

    todoList.appendChild(li);
}


function saveTodo(task) {
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.push(task);
    localStorage.setItem("todos", JSON.stringify(todos));
}


function removeTodo(task) {
    let todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos = todos.filter(t => t !== task);
    localStorage.setItem("todos", JSON.stringify(todos));
}


