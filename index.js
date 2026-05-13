let todoList = document.getElementById("todo-list")
let todoInput = document.getElementById("todo-input")
let errorMessage = document.getElementById("error-message")
let clearMessage = document.getElementById("clear-message")
let todoItems = []

function saveTasks () {
    localStorage.setItem("todoItems", JSON.stringify(todoItems))
}

function loadTasks () {
    const saved = localStorage.getItem("todoItems")
    if (saved) {
        todoItems = JSON.parse(saved)
    } 
    todoItems.forEach((task) => {
        let li = document.createElement("li")
        let btn = document.createElement("button")
        btn.innerHTML = "&#128465;"
        li.textContent = task.text
        li.addEventListener('click', () => {
        li.classList.toggle('done')})
        btn.onclick = (e) => {
        e.stopPropagation()
        todoItems = todoItems.filter(item => item.text !== task.text)
        saveTasks()
        li.remove()
        updateClearMessage()
    }
    li.append(btn)
    todoList.append(li)
})
}

function updateClearMessage() {
    if (todoList.children.length === 0) {
        clearMessage.classList.remove("hide")
    } else {
        clearMessage.classList.add("hide")
    }
}

function addTask(e) {
    e.preventDefault()
    errorMessage.textContent = ""
    if (todoInput.value.trim() === "") {
        errorMessage.textContent = "⚠️ Please fill out this field."
        todoInput.style.borderColor = "#ff4444"
        return
    }
    todoInput.style.borderColor = "#ddd"
    const task = { text: todoInput.value, done: false }
    todoItems.push(task)
    let li = document.createElement("li")
    li.textContent = todoInput.value
    li.addEventListener('click', () => {
    li.classList.toggle('done')
})
    let btn = document.createElement("button")
    btn.innerHTML = "&#128465;"
    btn.onclick = (e) => {
        e.stopPropagation()
        todoItems = todoItems.filter(item => item.text !== task.text)
        saveTasks()
        li.remove()
        updateClearMessage()
    }
    li.append(btn)
    todoList.append(li)
    todoInput.value = ""
    updateClearMessage()
    saveTasks()

}
document.getElementById("todo-form").addEventListener("submit", addTask)
loadTasks()
