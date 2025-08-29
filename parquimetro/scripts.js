class Parquimetro {
  constructor(valor) {
    this.valor = parseFloat(valor);
    this.opcoes = [
      { preco: 3.00, tempo: 120 },
      { preco: 1.75, tempo: 60 },
      { preco: 1.00, tempo: 30 }
    ];
  }

  calcularTempo() {
    if (this.valor < 1.00) {
      return {
        mensagem: "Valor insuficiente. Insira pelo menos R$1,00.",
        tempo: 0,
        troco: 0
      };
    }

    for (let opcao of this.opcoes) {
      if (this.valor >= opcao.preco) {
        const troco = (this.valor - opcao.preco).toFixed(2);
        return {
          mensagem: `Tempo de permanência: ${opcao.tempo} minutos. Troco: R$${troco}`,
          tempo: opcao.tempo,
          troco
        };
      }
    }

    return {
      mensagem: "Valor inválido.",
      tempo: 0,
      troco: 0
    };
  }
}

function simularParquimetro() {
  const valorInput = document.getElementById("valor").value;
  const parquimetro = new Parquimetro(valorInput);
  const resultado = parquimetro.calcularTempo();

  document.getElementById("resultado").innerText = resultado.mensagem;
}
