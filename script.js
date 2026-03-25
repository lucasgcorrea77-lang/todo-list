function adicionarTarefa() {
    let input = document.getElementById("tarefa");
    let texto = input.value;

    if (texto === "") {
        alert("Digite uma tarefa!");
        return;
    }

    let li = document.createElement("li");

    // Texto da tarefa
    let span = document.createElement("span");
    span.textContent = texto;

    // Status
    let status = document.createElement("small");
    status.textContent = "Pendente";
    status.style.marginLeft = "10px";
    status.style.color = "orange";

    // Agrupar texto + status
    let divTexto = document.createElement("div");
    divTexto.appendChild(span);
    divTexto.appendChild(status);

    divTexto.onclick = function () {
        li.classList.toggle("concluida");

        if (li.classList.contains("concluida")) {
            status.textContent = "Concluída";
            status.style.color = "green";
        } else {
            status.textContent = "Pendente";
            status.style.color = "orange";
        }
    };

    // Botão remover
    let btn = document.createElement("button");
    btn.textContent = "X";

    btn.onclick = function () {
        li.remove();
    };

    li.appendChild(divTexto);
    li.appendChild(btn);

    document.getElementById("lista").appendChild(li);

    input.value = "";
}