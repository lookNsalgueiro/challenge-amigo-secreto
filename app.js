//O principal objetivo deste desafio é fortalecer suas habilidades em lógica de programação. Aqui você deverá desenvolver a lógica para resolver o problema.
// Cria um array vazio para armazenar a lista de amigos.
let amigos = [];

/**
 * Adiciona um amigo à lista.
 */
function adicionarAmigo() {
    // Seleciona o campo de entrada e a lista de amigos no HTML.
    let amigoInput = document.getElementById('amigo');
    let lista = document.getElementById('listaAmigos');

    // Verifica se o campo de entrada não está vazio.
    if (amigoInput.value == '') {
        alert('Por favor, digite um nome!');
        return; // Para a execução da função se o campo estiver vazio.
    }

    // Adiciona o nome do amigo ao array.
    amigos.push(amigoInput.value);

    // Atualiza a lista de amigos exibida na tela.
    lista.textContent = amigos.join(', ');

    // Limpa o campo de entrada e foca nele para a próxima digitação.
    amigoInput.value = '';
    amigoInput.focus();
}

/**
 * Realiza o sorteio do amigo secreto.
 */
function sortearAmigo() {
    // Verifica se há pelo menos 2 amigos para o sorteio.
    if (amigos.length < 2) {
        alert('Adicione pelo menos 2 amigos para sortear!');
        return;
    }

    // Embaralha o array de amigos.
    embaralha(amigos);

    // Seleciona a lista de resultados no HTML.
    let sorteio = document.getElementById('resultado');

    // Cria a lista de sorteio (amigo -> amigo secreto).
    for (let i = 0; i < amigos.length; i++) {
        // Cria um elemento de parágrafo para cada par sorteado.
        let par = document.createElement('p');

        if (i == amigos.length - 1) {
            // O último amigo da lista tira o primeiro.
            par.textContent = amigos[i] + ' --> ' + amigos[0];
        } else {
            // O amigo atual tira o próximo da lista.
            par.textContent = amigos[i] + ' --> ' + amigos[i + 1];
        }

        // Adiciona o parágrafo à lista de resultados.
        sorteio.appendChild(par);
    }
}

/**
 * Função para embaralhar um array (algoritmo de Fisher-Yates).
 * @param {Array} lista - O array a ser embaralhado.
 */
function embaralha(lista) {
    for (let indice = lista.length; indice; indice--) {
        const indiceAleatorio = Math.floor(Math.random() * indice);
        [lista[indice - 1], lista[indiceAleatorio]] = [lista[indiceAleatorio], lista[indice - 1]];
    }
}