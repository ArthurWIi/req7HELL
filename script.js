function trocarTema() {
    const body = document.body;
    const texto = document.getElementById("texto");

    if (body.classList.contains("dark")) {
        body.classList.remove("dark");
        body.classList.add("light");
        texto.innerText = "Modo: Claro ☀️";
    } else {
        body.classList.remove("light");
        body.classList.add("dark");
        texto.innerText = "Modo: Escuro 🌑";
    }
}