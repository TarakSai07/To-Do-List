//1.get all reference of all buttons and different tasks handling and it's functionality
const AddTaskbtn = document.getElementById("AddTaskbtn");
const EditTaskbtn = document.getElementById("EditTaskbtn");
const DeleteTaskbtn = document.getElementById("DeleteTaskbtn");
const MarkTaskbtn = document.getElementById("MarkTaskbtn");
const ListTasksbtn = document.getElementById("ListTasksbtn");
//so this is where we keep all tasks ok or (in memory)
let tasks = [];


//2.then load tasks from local storage when page starts
document.addEventListener("DOMContentLoaded", loadTasks);
//function to load
function loadTasks(){
    //get tasks from browser storage
    const saved = localStorage.getItem("tasks");
    //if tasks saved the convert string to array
    if(saved){
        tasks = JSON.parse(saved);
    }
    //then after convertion displays the tasks
    showTasks();
}


//3.save the tasks back into localstorage
function saveTasks(){
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


//4.showing all tasks in a lists
function showTasks(){
    let listArea = document.getElementById("taskListArea");

    //if no list are exists otherwise -> create one
    if(!listArea){
        //create a div
        listArea = document.createElement("div");
        //give id for that
        listArea.id = "taskListArea";
        //giving margin for that
        listArea.style.margin = "20px";
        document.body.appendChild(listArea);
    }

    //clear old content
    listArea.innerHTML = "<h3>Your Tasks</h3>";
    //checking whether tasks present or not
    if(tasks.length == 0){
        listArea.innerHTML = "<p>No Tasks Yet!";
        return;
    }

    //creating a list of tasks
    //creating a unordered list
    const ul = document.createElement("ul");
    //set display as none
    ul.style.display = "none";
    //setting up padding
    ul.style.padding = "0";

    //for each loop through tasks
     tasks.forEach(task, index =>{
        //creating ordered list
      const li = document.createElement("li");
      //padding
    li.style.padding = "5px";
    //margin
    li.style.margin = "5px";
    //border
    li.style.border = "1px solid gray";
    //border radius
    li.style.borderRadius = "10px";
    //background color
    // green if done, red if pending
    li.style.backgroundColor = task.done ? "#d4edda" : "#f8d7da";
    li.textContent = `${index + 1}. ${task.text} ${task.done ? "(✅ Done)" : ""}`;
    li.appendChild(li);
     });
    //append list area
    listArea.appendChild(ul);
}


//5.AddTaskbtn functionality
AddTaskbtn.addEventListener("click", () => {
    //entering the new task
     const taskTask = prompt("Enter your new task:");
     //checking if task entered
     if(taskTask){
        tasks.push({text : taskTask, done : false});
        saveTasks();
        showTasks();
     }
});


//6.EditTaskbtn functionality
EditTaskbtn.addEventListener("click", () => {
    //checking whether tasks present or not
    if(tasks.length == 0){
        alert("No tasks to edit");
        return;
    }
    const index = prompt(`Enter task number to edit(1- {tasks.length})`);
    const pos = parseInt(index) - 1;
    
    //entering the new task through edit
    if(pos >= 0 && pos < tasks.length){
        const newText = prompt("Enter the new text for the task:",tasks[pos].text);
        //make this text as new
        if(newText){
            tasks[pos].text = newText;
            saveTasks();
            showTasks();
        } 
    }
    else{
        alert("Invalid task number!");
    }
});


//7.DeleteTaskbtn functionality
DeleteTaskbtn.addEventListener("click", () => {
  if (tasks.length === 0) {
    alert("No tasks to delete!");
    return;
  }
  const index = prompt(`Enter task number to delete (1 - ${tasks.length}), or type 'all' to delete everything:`);
  
  if(index.toLowerCase === "all"){
    tasks = [];
  }
   else {
    const pos = parseInt(index) - 1;
    if (pos >= 0 && pos < tasks.length) {
      tasks.splice(pos, 1);
    } else {
      alert("Invalid task number!");
    }
  }
  saveTasks();
  showTasks();
});


//8.MarkTaskbtn functionality
MarkTaskbtn.addEventListener("click", () => {
  if (tasks.length === 0) {
    alert("No tasks to mark!");
    return;
  }
  const index = prompt(`Enter task number to mark as complete (1 - ${tasks.length}):`);
  const pos = parseInt(index) - 1;

  if (pos >= 0 && pos < tasks.length) {
    tasks[pos].done = true;
    saveTasks();
    showTasks();
  } else {
    alert("Invalid task number!");
  }
});     


//9.ListTasksbtn functionality
ListTasksbtn.addEventListener("click", () => {
  // Redirect user to task list page
  window.location.href = "tasks.html";
});







//handling the contact form
document.getElementById("contactForm")?.addEventListener("submit", function(e){
         e.preventDefault();

const email = document.getElementById("emailLabel").value;
const message = document.getElementById("messageLabel").value;

if(email && message)
{
    alert(`✅ Thank you for contacting us!\n\nEmail: ${email}\nMessage: ${message}`);
    this.reset();
}
else{
    alert("⚠️ Please fill out all fields before submitting.");
}
});



//darkModeToggle
const darkModeToggle = document.getElementById("darkModeToggle");
darkModeToggle.addEventListener("click",() => {
    document.body.classList.toggle("dark-mode");

    //updating buttons
    if(document.body.classList.contains("dark-mode"))
    {
      darkModeToggle.textContent = "☀️ Light Mode";
      localStorage.setItem("theme", "dark");
    }
    else{
        darkModeToggle.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }
});
    //loading that
    window.addEventListener("DOMContentLoaded", () => {
      if(localStorage.getItem("theme") == dark) {
          document.body.classList.add("dark-mode");
       darkModeToggle.textContent = "☀️ Light Mode";

      }
    });



    //scrolling bottom to top
    const scrollTopBtn = document.getElementById("scrollTopBtn");
    window.addEventListener("scroll",() => {
        
        if(window.screenY > 200)
        {
            scrollTopBtn.style.display = "block";
        }
        else{
            scrollTopBtn.classList = "show";
        }
    });
    //when we click it, it will go to top
    scrollTopBtn.addEventListener("click",() => {
       window.scrollTo({top : 0, behavior : "smooth"});
    });