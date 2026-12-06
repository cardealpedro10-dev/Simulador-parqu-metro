import { Parquimetro } from "./classes.js";
import { formatarMoeda, validarValor } from "./utils.js";

const form = document.getElementById("parquimetro-form");
const inputValor = document.getElementById("valor-input");
const resultado = document.getElementById("resultado");
const parquimetro = new Parquimetro(2.0, 120);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const valor = Number.parseFloat(inputValor.value);

  if (!validarValor(valor)) {
    resultado.innerHTML = `<p class="erro">Digite um valor numérico válido.</p>`;
    return;
  }

  const calculo = parquimetro.calcular(valor);

  if (!calculo.valido) {
    resultado.innerHTML = `<p class="erro">${calculo.mensagem}</p>`;
    return;
  }

  resultado.innerHTML = `
    <p><strong>Tempo de permanência:</strong> ${calculo.minutos} minutos</p>
    <p><strong>Troco:</strong> ${formatarMoeda(calculo.troco)}</p>
  `;
});
