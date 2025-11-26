let input = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

// Add Task
addBtn.addEventListener("click", function () {
    
    let task = input.value.trim();

    if(task === ""){
        alert("Please enter a valid task!");
        return;
    }

    // Create li
    let li = document.createElement("li");
    li.textContent = task;

    // Complete Button
    let compBtn = document.createElement("button");
    compBtn.textContent = "Complete";
    compBtn.classList.add("compBtn");

    compBtn.addEventListener("click", function(){
        li.classList.toggle("completed");
    });

    // Delete Button
    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.classList.add("delBtn");

    delBtn.addEventListener("click", function(){
        li.remove();
    });

    // Append buttons
    li.appendChild(compBtn);
    li.appendChild(delBtn);

    // Add to list
    taskList.appendChild(li);

    // Clear input
    input.value = "";
});
