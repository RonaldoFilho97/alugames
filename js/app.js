    function alterarStatus(id, event) {
        event.preventDefault();
        let gameClicado = document.getElementById(`game-${id}`);
        let imagem = gameClicado.querySelector('.dashboard__item__img');
        let botao = gameClicado.querySelector('.dashboard__item__button');
        let nomeJogo = gameClicado.querySelector('.dashboard__item__name');
        const textoDoGame = nomeJogo.textContent;
        

        
        if (imagem.classList.contains('dashboard__item__img--rented')) {
            let confirmacao = confirm("Você tem certeza que deseja devolver?");

            if (confirmacao) {
            alert(`Você clicou em Ok! Jogo ${textoDoGame} devolvido!.`);
            } else {
            alert("Você clicou em Cancelar. Ação não realizada.");
            return;
            }

            imagem.classList.remove('dashboard__item__img--rented');
            botao.classList.remove('dashboard__item__button--return');
            botao.textContent = 'Alugar';
        } else {
            alert(`Você está alugando ${textoDoGame}, desde já boa diversão!` );
            imagem.classList.add('dashboard__item__img--rented');
            botao.classList.add('dashboard__item__button--return');
            botao.textContent = 'Devolver';
        }
        jogosAlugados();
    }


function jogosAlugados(){
    let alugados = document.querySelectorAll('.dashboard__item__img--rented');

    let quantidadeAlugado = document.querySelector("#contador-jogos");

    let totalAlugados = alugados.length;


    quantidadeAlugado.textContent = `Jogos alugados: ${totalAlugados}`;

    

}




alterarStatus(1,2,3);