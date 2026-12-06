export function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function validarValor(valor) {
  return typeof valor === "number" && !Number.isNaN(valor) && valor >= 0;
}
