$(function () {
    const $balloon = $("#balloon");
    const colors = ["red", "green", "blue"];
    const INITIAL_SIZE = 200;
    const MAX_SIZE = 420;

    let size = INITIAL_SIZE;
    let colorIndex = 0;

    function renderBalloon() {
        $balloon.css({
            width: `${size}px`,
            height: `${size}px`,
            "background-color": colors[colorIndex]
        });
    }

    $balloon.on("click", function () {
        size += 10;
        colorIndex = (colorIndex + 1) % colors.length;

        if (size > MAX_SIZE) {
            size = INITIAL_SIZE;
            colorIndex = 0;
        }

        renderBalloon();
    });

    $balloon.on("mouseleave", function () {
        if (size > INITIAL_SIZE) {
            size = Math.max(INITIAL_SIZE, size - 5);
        }
        colorIndex = (colorIndex - 1 + colors.length) % colors.length;

        renderBalloon();
    });

    renderBalloon();
});
