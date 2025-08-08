let amigos = [];

function agregarAmigo() {
    let nombre = document.querySelector('#amigo').value.trim();
document.getElementById("resultado").innerHTML = "";
    if (nombre === "") {
        alert("El nombre no puede estar vacío");
        return;
    }

    if (amigos.some(a => a.toLowerCase() === nombre.toLowerCase())) {
        alert("Ese nombre ya está en la lista");
        return;
    }

    amigos.push(nombre);
    limpiarAmigos();
    mostrarLista();
}

function limpiarAmigos() {
    document.querySelector('#amigo').value = "";
}

function mostrarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";

    for (let i = 0; i < amigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("No hay amigos para sortear");
        return;
    }

    let indice = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indice];

    let resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li> Mi amigo secreto es: <strong>${amigoSorteado}</strong></li>`;
    amigos = [];
    document.getElementById("listaAmigos").innerHTML = "";
}
