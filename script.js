
// Safe helper to attach click handlers only when the element exists
function addButtonHandler(id, message) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('click', () => alert(message));
}

addButtonHandler('clickMe', 'Did you really think this button would do something? Guess what — it does nothing!');
addButtonHandler('pushMe', "P.S! this button does nothing either, and I didn't use google translate, chatgpt, gemini, or any other AI assistant to create those messages! so Don´t think that I don´t know anything about English because I do");
addButtonHandler('pushMeagain', 'Don´t take those messages seriously, they are just here to make you feel bad about clicking the buttons.');