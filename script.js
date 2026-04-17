let goalInput = document.getElementById('goalInput');
let addBtn = document.getElementById('addBtn');
let goalList = document.getElementById('goalList');

addBtn.addEventListener("click", function() {
    let goalText = goalInput.value;

    if(goalText !== "") { // it checks if the user actually typed something.
        let newGoal = document.createElement("li"); // it creates a new list item in browser's mind
        newGoal.textContent = goalText;  // 2. Put the user's text inside that <li>

        goalList.appendChild(newGoal); //this tells the goalList (your <ul>) to take that new item and display it.
        goalInput.value = ""; // 4. Clear the input box so the user can type the next goal
    } else {
        alert("Please type a goal first!");
    }
});