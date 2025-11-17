let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativasRestantes = 15;

function verificarPalpite() {
    let palpiteJogador = document.getElementById('palpite').value
    let palpiteNumero = Number(palpiteJogador)

    if (palpiteNumero < 1 || palpiteNumero > 100){
        document.getElementById('dica').textContent = "O número informado não é válido. Digite um número de 1 a 100!";
    } else {
        tentativasRestantes--;
        document.getElementById('tentativas').textContent = "Tentativas restantes: " + tentativasRestantes;
        
        if (tentativasRestantes === 0 && palpiteNumero != numeroSecreto){
            document.getElementById('dica').textContent = "💀 Game Over! O número era " + numeroSecreto;
            document.getElementById('palpite').disabled = true;
            document.querySelector('button').disabled = true;
        }
        
        else if (palpiteNumero === numeroSecreto) {
            document.getElementById('dica').textContent = "🎉 Parabéns! Você acertou!";
            document.getElementById('palpite').disabled = true;
            document.querySelector('button').disabled = true;

        } else if (palpiteNumero > numeroSecreto) {
            document.getElementById('dica').textContent = "📉 O número secreto é MENOR";
        } else {
            document.getElementById('dica').textContent = "📈 O número secreto é MAIOR";
        } 
    }
    document.getElementById('palpite').value = '';
}