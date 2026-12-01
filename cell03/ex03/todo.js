const listContainer = document.getElementById("ft_list");
const newBtn = document.getElementById("new-btn");
const COOKIE_NAME = "ft_todo_list";

function saveTodosToCookie(todos) {
    const encoded = encodeURIComponent(JSON.stringify(todos));
    const maxAge = 60 * 60 * 24 * 30;
    document.cookie = `${COOKIE_NAME}=${encoded}; max-age=${maxAge}; path=/`;
}

function loadTodosFromCookie() {
    const cookies = document.cookie ? document.cookie.split("; ") : [];
    for (const part of cookies) {
        const eqIndex = part.indexOf("=");
        if (eqIndex === -1) continue;
        const name = part.slice(0, eqIndex);
        if (name === COOKIE_NAME) {
            const rawValue = decodeURIComponent(part.slice(eqIndex + 1));
            try {
                const parsed = JSON.parse(rawValue);
                return Array.isArray(parsed) ? parsed : [];
            } catch {
                return [];
            }
        }
    }
    return [];
}

function getCurrentTodos() {
    return Array.from(listContainer.children).map((el) => el.textContent);
}

function syncCookie() {
    saveTodosToCookie(getCurrentTodos());
}

function createTodoElement(text, insertAtTop = true) {
    const item = document.createElement("div");
    item.className = "todo-item";
    item.textContent = text;

    item.addEventListener("click", () => {
        const shouldRemove = confirm(`Do you want to remove "${text}"?`);
        if (shouldRemove) {
            item.remove();
            syncCookie();
        }
    });

    if (insertAtTop) {
        listContainer.prepend(item);
    } else {
        listContainer.append(item);
    }
}

newBtn.addEventListener("click", () => {
    const input = prompt("Enter a new TO DO:");
    if (input === null) return;

    const trimmed = input.trim();
    if (trimmed === "") return;

    createTodoElement(trimmed, true);
    syncCookie();
});

function init() {
    const savedTodos = loadTodosFromCookie();
    for (const todoText of savedTodos) {
        if (typeof todoText === "string" && todoText.length > 0) {
            createTodoElement(todoText, false);
        }
    }
}

init();
