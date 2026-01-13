
function loadPage(pageId) {
    const template = document.getElementById(pageId);
    // yung div mo ito//
    const app = document.getElementById("page");
    app.innerHTML = "";
    app.appendChild(template.content.cloneNode(true));
}
//yung id nang template ito//
loadPage("student");
