let todoItemsContainer = document.getElementById("todoItemsContainer");
let todoUserInput = document.getElementById("todoUserInput");

let todoList = [
    { text: "Learn HTML", uniqueNo: 1 },
    { text: "Learn CSS", uniqueNo: 2 },
    { text: "Learn JavaScript", uniqueNo: 3 }
];

function createAndAppendTodo(todo) {
    let todoId = "todo" + todo.uniqueNo;

    let liEl = document.createElement("li");
    liEl.classList.add("todo-item-container");
    liEl.id = todoId;

    let checkboxEl = document.createElement("input");
    checkboxEl.type = "checkbox";
    checkboxEl.classList.add("checkbox-input");

    let labelContainer = document.createElement("div");
    labelContainer.classList.add("label-container");

    let labelEl = document.createElement("label");
    labelEl.textContent = todo.text;
    labelEl.classList.add("todo-item-label");

    let deleteIconContainer = document.createElement("div");
    let deleteIcon = document.createElement("i");
    deleteIcon.classList.add("far", "fa-trash-alt", "delete-icon");

    deleteIcon.onclick = function () {
        todoItemsContainer.removeChild(liEl);
    };

    deleteIconContainer.appendChild(deleteIcon);
    labelContainer.appendChild(labelEl);
    labelContainer.appendChild(deleteIconContainer);

    liEl.appendChild(checkboxEl);
    liEl.appendChild(labelContainer);

    todoItemsContainer.appendChild(liEl);
}

for (let todo of todoList) {
    createAndAppendTodo(todo);
}

function addTodo() {
    let userInputValue = todoUserInput.value;

    if (userInputValue === "") {
        alert("Enter a valid task");
        return;
    }

    let newTodo = {
        text: userInputValue,
        uniqueNo: todoList.length + 1
    };

    todoList.push(newTodo);
    createAndAppendTodo(newTodo);
    todoUserInput.value = "";
}
