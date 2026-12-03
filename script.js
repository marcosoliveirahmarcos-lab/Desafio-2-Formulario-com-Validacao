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

// Data de nascimento: formato dd/mm/aaaa, data que existe e não futura
function validarNascimento() {
  const valor = document.getElementById("nascimento").value.trim();
  const partes = valor.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

  // 1) formato
  if (!partes) {
    mostrarErro("nascimento", "Digite a data no formato dd/mm/aaaa");
    return false;
  }

  const dia = Number(partes[1]);
  const mes = Number(partes[2]);
  const ano = Number(partes[3]);

  // 2) a data existe? (o JavaScript "corrige" 31/02 para março,
  // então comparamos o resultado com o que a pessoa digitou)
  const data = new Date(ano, mes - 1, dia);
  const existe =
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia;

  if (!existe) {
    mostrarErro("nascimento", "Essa data não existe. Confira o dia e o mês");
    return false;
  }

  // 3) não pode ser no futuro
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  if (data > hoje) {
    mostrarErro("nascimento", "A data de nascimento não pode ser no futuro");
    return false;
  }

  limparErro("nascimento");
  return true;
}

// Calcula um dígito verificador do CPF.
// quantidade = 9 calcula o 1º dígito; quantidade = 10 calcula o 2º.
function calcularDigitoCpf(cpf, quantidade) {
  let soma = 0;

  for (let i = 0; i < quantidade; i++) {
    soma += Number(cpf[i]) * (quantidade + 1 - i);
  }

  const resto = (soma * 10) % 11;
  return resto === 10 ? 0 : resto;
}

// CPF: 11 números e dígitos verificadores corretos
function validarCpf() {
  const valor = document.getElementById("cpf").value;
  const cpf = valor.replace(/\D/g, "");

  // 11 números e não pode ser todos iguais (ex.: 111.111.111-11)
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) {
    mostrarErro("cpf", "Insira um CPF válido");
    return false;
  }

  const digito1 = calcularDigitoCpf(cpf, 9);
  const digito2 = calcularDigitoCpf(cpf, 10);

  if (digito1 !== Number(cpf[9]) || digito2 !== Number(cpf[10])) {
    mostrarErro("cpf", "Insira um CPF válido");
    return false;
  }

  limparErro("cpf");
  return true;
}

// Quando clicar em "Fazer inscrição"
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede a página de recarregar

  validarTelefone();
  validarEmail();
  validarNascimento();
  validarCpf();
});