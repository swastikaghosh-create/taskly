
let form = document.getElementById("addTaskForm");
let textInput = document.getElementById("taskTitle");
let desc = document.getElementById("taskDesc");

let dateInput = document.getElementById("taskDueDate");


let tasks = document.getElementById("tasks");

// let priority=document.getElementById("priority").children.checked===true;
// console.log(document.getElementById("priority").children)



let msg = document.getElementById("msg");
let add = document.getElementById("addtask");



form.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("button clicked");

    formValidation();
});

let formValidation = () => {
    if (textInput.value === "") {
        msg.innerHTML = "Title cannot be blank";
        console.log("failure");
    } else {
        console.log("successs");
        msg.innerHTML = "";
        acceptData();


        // add.setAttribute("data-bs-dismiss", "modal");
        // add.click();

        // (() => {
        //     add.setAttribute("data-bs-dismiss", "");
        // })();
    }
};

let data = [];

let acceptData = () => {
    

    let priorityVal=1;
    let theme;

    if (document.getElementById('low').checked) {
        
        priorityVal="Low";
        theme="theme-success";
    } else if (document.getElementById('med').checked) {
       
        priorityVal="Medium";
        theme="theme-warning";
    } else if (document.getElementById('high').checked) {
        
        priorityVal="High";
        theme="theme-danger";
    }



    let list="done"
    if (document.getElementById('done').checked) {
        list="done";
    } else if (document.getElementById('todo').checked) {
       list="todo"
    } else if (document.getElementById('inprogress').checked) {
        list="inprogress";
    }

    

data.push({
    text: textInput.value,
    date: dateInput.value,
    description: desc.value,
    priorVal:priorityVal,
    theme:theme,
    list:list,
});

localStorage.setItem("data", JSON.stringify(data));
console.log(data);

createTasks();
};

let createTasks = () => {
    todo_tasks.innerHTML = "";

    // if(${x.list}=="done"){

    // }
    data.map((x, y) => {
        return (todo_tasks.innerHTML += `
    <div class="col" id=${y}>  
            <div class="card h-100" id="tasks">
                <div class="card-body">
                            <h4 class="card-title lower">${x.text} 
                            <span class="badge ${x.theme}">${x.priorVal}</span>
                                    </h4>
                            <p class="card-text">${x.description}</p>
                </div>
                <div class="card-footer">
                            <small class="fg-2">${x.date}</small>
                            <button type="button" class="btn-outline theme-danger" data-bs-toggle="dialog"
                                data-bs-target="#Dialog1">
                                Delete
                            </button>

                            <dialog class="dialog" id="Dialog1" aria-labelledby="DialogLabel1">
                                <div class="dialog-header">
                                    <h1 class="dialog-title" id="DialogLabel1">Delete Task?</h1>
                                    <button type="button" class="btn-close" data-bs-dismiss="dialog"
                                        aria-label="Close"></button>
                                </div>
                                <div class="dialog-body">
                                    <p>Your task will be removed from the board</p>
                                </div>
                                <div class="dialog-footer">
                                    <button type="button" class="btn-solid theme-secondary"
                                        data-bs-dismiss="dialog">Keep it</button>
                                    <button type="button" class="btn-solid theme-danger" onClick ="deleteTask(this);createTasks()">Delete</button>
                                </div>
                            </dialog>
                </div>
            </div>
        </div>
    `);

    });

    resetForm();
};

let resetForm = () => {
    textInput.value = "";
    dateInput.value = "";
    desc.value = "";
};


let deleteTask = (e) => {
    e.parentElement.parentElement.parentElement.parentElement.remove();

        // console.log(e.parentElement.parentElement)

    data.splice(e.parentElement.parentElement.parentElement.id, 1);

    localStorage.setItem("data", JSON.stringify(data));

    console.log(data);
};



// (() => {
//   data = JSON.parse(localStorage.getItem("data")) || [];
//   console.log(data);
//   createTasks();
// })();


