
let form = document.getElementById("addTaskForm");
let textInput = document.getElementById("taskTitle");
let desc = document.getElementById("taskDesc");

let dateInput = document.getElementById("taskDueDate");

dateInput.min = new Date().toISOString().split("T")[0];
// console.log(".....",new Date().toISOString().split("T"))



let tasks = document.getElementById("tasks");

let frmClsBtn = document.getElementById("formCloseButton");

let addtask = document.getElementById("addtask");

let msg = document.getElementById("msg");
let add = document.getElementById("addtask");




frmClsBtn.addEventListener("click", function () {
    resetForm();

});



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

    }
};


let getFormMeta = () => {
    let priorityVal = "Low";
    let theme = "theme-success";

    if (document.getElementById("med").checked) {
        priorityVal = "Medium";
        theme = "theme-warning";
    } else if (document.getElementById("high").checked) {
        priorityVal = "High";
        theme = "theme-danger";
    }

    let list = "done";
    if (document.getElementById("todo").selected) {
        list = "todo";
    } else if (document.getElementById("inprogress").selected) {
        list = "inprogress";
    }

    return { priorityVal, theme, list };
};

let data = [];

let editId = null;


let acceptData = () => {
    const { priorityVal, theme, list } = getFormMeta();

    if (editId !== null) {
        
        data = data.map((task) =>
            task.uniqid === editId
                ? {
                      ...task,
                      text: textInput.value,
                      date: dateInput.value,
                      description: desc.value,
                      priorVal: priorityVal,
                      theme: theme,
                      list: list,
                  }
                : task
        );
        editId = null; 
    } else {
        data.push({
            uniqid: "id" + new Date().getTime(),
            text: textInput.value,
            date: dateInput.value,
            description: desc.value,
            priorVal: priorityVal,
            theme: theme,
            list: list,
        });
    }

    localStorage.setItem("data", JSON.stringify(data));
    createTasks();
};

let createTasks = () => {
    todo_tasks.innerHTML = "";

    let todo_item = data.filter(fil => fil.list == "todo");
    console.log("items:", todo_item)
    renderfunc(todo_item, todo_tasks);
    document.getElementById("three-containerTodo").textContent = todo_item.length;
    document.getElementById("list-of-itemsTodo").textContent = todo_item.length;




    inprogress_tasks.innerHTML = "";

    let inprogress_item = data.filter(fil => fil.list == "inprogress");
    console.log("items:", inprogress_item)
    renderfunc(inprogress_item, inprogress_tasks);
    document.getElementById("three-containerInpro").textContent = inprogress_item.length;
    document.getElementById("list-of-itemsInpro").textContent = inprogress_item.length;


    done_tasks.innerHTML = "";

    let done_item = data.filter(fil => fil.list == "done");
    console.log("items:", done_item);
    renderfunc(done_item, done_tasks);
    document.getElementById("three-containerDone").textContent = done_item.length;
    document.getElementById("list-of-itemsDone").textContent = done_item.length;


    document.getElementById("taskcountTotal").textContent = data.length + " Tasks acrosss 3 Lists";



};

let renderfunc = (items, name) => {
    // console.log("rendering...")
    items.map((x, y) => {
        return (name.innerHTML += `
    <div class="col" id=${x.uniqid}>  
            <div class="card h-100" id="tasks">
                <div class="card-body">
                        <div id="title-div">
                            <h4 class="card-title lower">${x.text} </h4>
                            <span class="badge ${x.theme}">${x.priorVal}</span>
                        </div>
                            <p class="card-text">${x.description}</p>
                        
                </div>
                <div class="card-footer">
                            <small class="fg-2">${x.date}</small>
                            <div>
                            
                            <button class="btn-outline theme-warning" onClick= "editTask(${x.uniqid})" data-bs-toggle="dialog" data-bs-target="#slideDownDialog" class="fas fa-edit">Edit</button>

                            <button type="button" class="btn-outline theme-danger" data-bs-toggle="dialog"
                                data-bs-target="#Dialog${x.uniqid}">
                                Delete
                            </button>
                            </div>

                            <dialog class="dialog" id="Dialog${x.uniqid}" aria-labelledby="DialogLabel${x.uniqid}">
                                <div class="dialog-header">
                                    <h1 class="dialog-title" id="DialogLabel${x.uniqid}">Delete Task?</h1>
                                    <button type="button" class="btn-close" data-bs-dismiss="dialog"
                                        aria-label="Close"></button>
                                </div>
                                <div class="dialog-body">
                                    <p>Your task will be removed from the board</p>
                                </div>
                                <div class="dialog-footer">
                                    <button type="button" class="btn-solid theme-secondary"
                                        data-bs-dismiss="dialog">Keep it</button>
                                    <button type="button" class="btn-solid theme-danger" onClick ="deleteTask(${x.uniqid});createTasks()">Delete</button>
                                </div>
                            </dialog>
                </div>
            </div>
        </div>
    `);

    });
    resetForm();
}

let resetForm = () => {
    textInput.value = "";
    dateInput.value = "";
    desc.value = "";

};


let deleteTask = (uid) => {
    let ele = document.getElementById(uid.id);
    // console.log(ele)

    console.log(uid)

    for (let i = 0; i < data.length; i++) {

        if (data[i].uniqid === uid.id) {
            console.log(data[i].uniqid, uid.id)
            data.splice(i, 1);
            break;
        }
    }


    localStorage.setItem("data", JSON.stringify(data));
    ele.remove();
};


let editTask = (e) => {
    editId = e.id; 
    let selectedTask = data.find((task) => task.uniqid === editId);

    textInput.value = selectedTask.text;
    dateInput.value = selectedTask.date;
    desc.value = selectedTask.description;

    if (selectedTask.priorVal === "Low") {
        document.getElementById("low").checked = true;
    } else if (selectedTask.priorVal === "Medium") {
        document.getElementById("med").checked = true;
    } else {
        document.getElementById("high").checked = true;
    }

    document.getElementById(selectedTask.list).selected = true;
};



(() => {
    data = JSON.parse(localStorage.getItem("data")) || [];
    console.log(data);
    createTasks();
})();


