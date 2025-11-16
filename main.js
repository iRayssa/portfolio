// PROJETOS FICTÍCIOS DA RAYSSA
const projects = [
    {
        title: "Sistema de Loja Gamer",
        description: "Projeto fictício de um site de e-commerce voltado para produtos gamers. Interface moderna e catálogo dinâmico.",
        img: "assets/img/placeholder1.svg",
        link: "#"
    },
    {
        title: "App de Rotinas Inteligentes",
        description: "Aplicativo fictício que organiza rotina de estudos, hábitos e tarefas usando lógica simples.",
        img: "assets/img/placeholder2.svg",
        link: "#"
    },
    {
        title: "Dashboard de Análise de Jogos",
        description: "Dashboard fictício com estatísticas de jogos, gráficos e insights.",
        img: "assets/img/placeholder3.svg",
        link: "#"
    }
];

// Renderizar projetos na página
const list = document.getElementById("project-list");

if (list) {
    projects.forEach(p => {
        list.innerHTML += `
            <div class="project-card">
                <img src="${p.img}" width="100">
                <h3>${p.title}</h3>
                <p>${p.description}</p>
                <a href="${p.link}" target="_blank" class="btn">Ver mais</a>
            </div>
        `;
    });
}

// Formulário de contato com localStorage
const form = document.getElementById("contact-form");

if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const message = document.getElementById("message").value;

        const saved = JSON.parse(localStorage.getItem("messages")) || [];
        saved.push({ name, email, message });
        localStorage.setItem("messages", JSON.stringify(saved));

        alert("Mensagem enviada!");
        form.reset();
    });
}

const clearBtn = document.getElementById("clear");

if (clearBtn) {
    clearBtn.addEventListener("click", () => {
        localStorage.removeItem("messages");
        alert("Mensagens removidas!");
    });
}
