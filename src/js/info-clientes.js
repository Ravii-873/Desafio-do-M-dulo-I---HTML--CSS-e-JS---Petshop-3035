function setupModalListeners() {
    const openModals = document.querySelectorAll(".card-cliente");

    openModals.forEach(button => {
        button.addEventListener("click", () => {
            const modalId = button.getAttribute("data-modal");
            const modal = document.getElementById(modalId);

            modal.showModal();
        });
    });

    const closeModals = document.querySelectorAll(".btn-close-modal");

    closeModals.forEach(button => {
        button.addEventListener("click", () => {
            const modalId = button.getAttribute("data-modal");
            const modal = document.getElementById(modalId);

            modal.close();
        });
    });
}


/* --- --- --- */


const cardsContainer = document.querySelector("main");

function convertDate(origDate) {
    const parts = origDate.split("-");
    const date = `${parts[2]}/${parts[1]}/${parts[0]}`;

    return date;
}

const loadUsers = () => {
    cardsContainer.innerHTML = "";

    const savedUserJSON = localStorage.getItem("users");
    const savedUser = JSON.parse(savedUserJSON);

    savedUser.forEach((user, index) => {
        const date = convertDate(user["data-atendimento"]);

        const card = `
            <button class="card-cliente" data-modal="modal-${index}">
                <div class="cliente">
                    <h3>${user["nome-pet"]}</h3>
                    <p>${user["pet"]}</p>
                </div>
                <p class="data-atendimento">${date}</p>
            </button>

            <dialog id="modal-${index}">
                <div class="modal-header">
                    <h2>Ficha do Cliente</h2>
                    <button class="btn-close-modal" data-modal="modal-${index}">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="title">
                        <span>Tutor<span>
                    </div>
                    <div class="info">
                        <span class="info-rotulo">Nome:</span>
                        <span class="info-valor">${user["nome-tutor"]}</span>
                    </div>
                    <div class="info">
                        <span class="info-rotulo">Telefone:</span>
                        <span class="info-valor">${user["telefone"]}</span>
                    </div>
                    <div class="info">
                        <span class="info-rotulo">Endereço:</span>
                        <span class="info-valor">${user["endereco"]}</span>
                    </div>
                    <div class="info">
                        <span class="info-rotulo">Atendimento:</span>
                        <span class="info-valor">${date}</span>
                    </div>
                    <div class="title">
                        <span>Pet<span>
                    </div>
                    <div class="info">
                        <span class="info-rotulo">Nome do Pet:</span>
                        <span class="info-valor">${user["nome-pet"]}</span>
                    </div>
                    <div class="info">
                        <span class="info-rotulo">Pet:</span>
                        <span class="info-valor">${user["pet"]}</span>
                    </div>
                    <div class="info">
                        <span class="info-rotulo">Idade do Pet:</span>
                        <span class="info-valor">${user["idade-pet"]} anos</span>
                    </div>
                    <div class="info">
                        <span class="info-rotulo">Porte:</span>
                        <span class="info-valor">${user["porte"]}</span>
                    </div>
                </div>
            </dialog>
        `;

        cardsContainer.insertAdjacentHTML("beforeend", card);
    });

    setupModalListeners();
}

loadUsers();