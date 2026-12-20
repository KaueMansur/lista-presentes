const campoPresente = document.getElementById("campo_presente");
const btnAddPresente = document.getElementById("btn_add_presente");
const listaPresentes = document.getElementById("lista_presentes");

let idAtual = 1;

function addPresente() {
    if (campoPresente.value.trim() != "") {
        const itemPresente = document.createElement("li");
        itemPresente.id = "item_presente_" + idAtual;

        const inputPresente = document.createElement("input");
        inputPresente.type = "text";
        inputPresente.value = campoPresente.value;
        inputPresente.id = "input_presente_" + idAtual;
        inputPresente.classList.add("input_presente");
        inputPresente.disabled = true;

        const btnExcluirItem = document.createElement("button");
        btnExcluirItem.innerText = "X";
        btnExcluirItem.id = "btn_excluir_item_" + idAtual;
        btnExcluirItem.classList.add("btn_excluir_item");

        const btnEditarItem = document.createElement("button");
        btnEditarItem.innerText = "editar"
        btnEditarItem.id = "btn_editar_item_" + idAtual;
        btnEditarItem.classList.add("btn_editar_item");

        const btnConfirmEdit = document.createElement("button");
        btnConfirmEdit.innerText = "Confirmar";
        btnConfirmEdit.id = "btn_confirm_edit_" + idAtual;
        btnConfirmEdit.classList.add("btn_confirm_edit");
        btnConfirmEdit.classList.add("btn_desativado");

        itemPresente.appendChild(inputPresente);
        itemPresente.appendChild(btnExcluirItem);
        itemPresente.appendChild(btnEditarItem);
        itemPresente.appendChild(btnConfirmEdit);

        campoPresente.value = "";
        campoPresente.focus();

        listaPresentes.appendChild(itemPresente);

        idAtual++;
    }
}

function excluirPresente(id){
    const presente = document.getElementById("item_presente_" + id);

    presente.remove();
}

function editarPresente(id){
    const presente = document.getElementById("input_presente_" + id);

    presente.disabled = false;

    const btnExcluirPresente = document.getElementById("btn_excluir_item_" + id);
    const btnEditarPresente = document.getElementById("btn_editar_item_" + id);
    const btnConfirmEdit = document.getElementById("btn_confirm_edit_" + id);
    
    btnExcluirPresente.classList.add("btn_desativado");
    btnEditarPresente.classList.add("btn_desativado");
    btnConfirmEdit.classList.remove("btn_desativado");   
}

function confirmEditPresente(id){
    const presente = document.getElementById("input_presente_" + id);

    presente.disabled = true;

    const btnExcluirPresente = document.getElementById("btn_excluir_item_" + id);
    const btnEditarPresente = document.getElementById("btn_editar_item_" + id);
    const btnConfirmEdit = document.getElementById("btn_confirm_edit_" + id);

    
    btnExcluirPresente.classList.remove("btn_desativado");
    btnEditarPresente.classList.remove("btn_desativado");
    btnConfirmEdit.classList.add("btn_desativado");   
}

btnAddPresente.addEventListener("click", addPresente);
campoPresente.addEventListener("keydown", (element) => {
    if (element.key === "Enter") {
        element.preventDefault();

        addPresente();
    }
});

document.addEventListener("click", (event)=>{
    if(event.target.classList.contains("btn_excluir_item")){
        excluirPresente(event.target.id.substring(17));
    }
});

document.addEventListener("click", (event)=>{
    if(event.target.classList.contains("btn_editar_item")){
        editarPresente(event.target.id.substring(16));
    }
});

document.addEventListener("click", (event)=>{
    if(event.target.classList.contains("btn_confirm_edit")){
        confirmEditPresente(event.target.id.substring(17));
    }
})