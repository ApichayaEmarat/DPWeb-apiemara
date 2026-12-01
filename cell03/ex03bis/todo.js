$(function () {
    const $list = $("#ft_list");
    const COOKIE_NAME = "ft_todo_list_jq";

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

    function syncCookie() {
        const todos = $list.children(".todo-item").map(function () {
            return $(this).text();
        }).get();
        saveTodosToCookie(todos);
    }

    function createTodoElement(text, insertAtTop = true) {
        const $item = $("<div></div>").addClass("todo-item").text(text);

        $item.on("click", function () {
            if (confirm(`Do you want to remove "${text}"?`)) {
                $(this).remove();
                syncCookie();
            }
        });

        if (insertAtTop) {
            $list.prepend($item);
        } else {
            $list.append($item);
        }
    }

    $("#new-btn").on("click", function () {
        const input = prompt("Enter a new TO DO:");
        if (input === null) return;

        const trimmed = input.trim();
        if (trimmed === "") return;

        createTodoElement(trimmed, true);
        syncCookie();
    });

    const savedTodos = loadTodosFromCookie();
    $.each(savedTodos, function (_, todoText) {
        if (typeof todoText === "string" && todoText.length > 0) {
            createTodoElement(todoText, false);
        }
    });
});
