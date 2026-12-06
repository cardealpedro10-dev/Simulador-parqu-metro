export class Parquimetro {
  constructor(tarifaPorHora = 2.0, tempoMaximoMinutos = 120) {
    this.tarifaPorHora = tarifaPorHora;
    this.tempoMaximoMinutos = tempoMaximoMinutos;
    this.valorMinimo = 0.5;
  }

  calcular(valorInserido) {
    if (valorInserido < this.valorMinimo) {
      return {
        valido: false,
        mensagem: `Valor insuficiente. O mínimo é R$ ${this.valorMinimo.toFixed(2).replace(".", ",")}.`,
      };
    }

    const valorMaximoPermitido = (this.tempoMaximoMinutos / 60) * this.tarifaPorHora;
    const valorUtilizado = Math.min(valorInserido, valorMaximoPermitido);
    const minutos = Math.min(
      this.tempoMaximoMinutos,
      Math.floor((valorUtilizado / this.tarifaPorHora) * 60)
    );
    const custo = (minutos / 60) * this.tarifaPorHora;
    const troco = Number(Math.max(0, valorInserido - custo).toFixed(2));

    return {
      valido: true,
      minutos,
      troco,
    };
  }
}
