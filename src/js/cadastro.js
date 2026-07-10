const form = document.getElementById("form");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const objectData = Object.fromEntries(data.entries());
    const savedUsersJSON = localStorage.getItem("users");

    const usersList = savedUsersJSON ? JSON.parse(savedUsersJSON) : [];
    const updatedUsersList = [...usersList, objectData];

    localStorage.setItem("users", JSON.stringify(updatedUsersList));

    form.reset();

    setTimeout(() => alert(`Cliente "${objectData["nome-tutor"]}" & "${objectData["nome-pet"]}" registrados!`), 200);
});