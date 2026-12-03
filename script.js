const formulario = document.getElementById("formulario");

// Mostra a mensagem de erro abaixo do campo
function mostrarErro(idCampo, mensagem) {
  const campo = document.getElementById(idCampo);
  const erro = document.getElementById("erro-" + idCampo);
  campo.classList.add("invalido");
  erro.textContent = mensagem;
}

// Apaga a mensagem de erro
function limparErro(idCampo) {
  const campo = document.getElementById(idCampo);
  const erro = document.getElementById("erro-" + idCampo);
  campo.classList.remove("invalido");
  erro.textContent = "";
}

// Telefone: 10 ou 11 números e sem letras
function validarTelefone() {
  const valor = document.getElementById("telefone").value;
  const numeros = valor.replace(/\D/g, "");
  const temLetras = /[a-zA-Z]/.test(valor);

  if (temLetras || (numeros.length !== 10 && numeros.length !== 11)) {
    mostrarErro("telefone", "Insira um número de telefone válido");
    return false;
  }

  limparErro("telefone");
  return true;
}

// E-mail: precisa ter formato nome@dominio.com
function validarEmail() {
  const valor = document.getElementById("email").value.trim();
  const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);

  if (!formatoValido) {
    mostrarErro("email", "Insira um e-mail válido");
    return false;
  }

  limparErro("email");
  return true;
}

// Quando clicar em "Fazer inscrição"
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  validarTelefone();
  validarEmail();
});