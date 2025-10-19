canvas = document.querySelector('canvas');
canvas.addEventListener("mousedown", function (e) {
    getMousePosition(canvas, e);
});
seedFilter();
//setChoices();

seedAutomata();
setSeed();
setRule();
calculateAutomata();
update_text_data();
plotAutomata();
//plotRule();
//# sourceMappingURL=main.js.map