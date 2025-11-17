function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") return;

    let ul = document.getElementById("taskList");
    let li = document.createElement("li");

    let check = document.createElement("div");
    check.className = "check";
    check.onclick = function () {
        li.classList.toggle("completed");
        check.classList.toggle("completed");
    };

    let span = document.createElement("span");
    span.innerText = taskText;

    let del = document.createElement("div");
    del.innerHTML = "✖";
    del.className = "delete";
    del.onclick = function () {
        ul.removeChild(li);
    };

    li.appendChild(check);
    li.appendChild(span);
    li.appendChild(del);

    ul.appendChild(li);
    input.value = "";
}
