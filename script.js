const form = document.getElementById("form-inscricao");

function validarTelefone(valor) {
  if (/[a-zA-Z]/.test(valor)) return false;
  const numeros = valor.replace(/\D/g, "");
  return numeros.length === 10 || numeros.length === 11;
}

function validarEmail(valor) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor.trim());
}

function validarCPF(valor) {
  const cpf = valor.replace(/\D/g, "");

  if (cpf.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(cpf)) return false; 

  const calcularDigito = (qtd) => {
    let soma = 0;
    for (let i = 0; i < qtd; i++) {
      soma += Number(cpf[i]) * (qtd + 1 - i);
    }
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };

  return calcularDigito(9) === Number(cpf[9]) &&
         calcularDigito(10) === Number(cpf[10]);
}

function validarDataNascimento(valor) {
  const partes = valor.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!partes) return false;

  const dia = Number(partes[1]);
  const mes = Number(partes[2]);
  const ano = Number(partes[3]);

  const data = new Date(ano, mes - 1, dia);

  const existe =
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia;
  if (!existe) return false;

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  return data <= hoje;
}

const campos = [
  {
    input: document.getElementById("telefone"),
    erro: document.getElementById("erro-telefone"),
    validar: validarTelefone,
    mensagem: "Insira um número de telefone válido"
  },
  {
    input: document.getElementById("email"),
    erro: document.getElementById("erro-email"),
    validar: validarEmail,
    mensagem: "Insira um e-mail válido"
  },
  {
    input: document.getElementById("cpf"),
    erro: document.getElementById("erro-cpf"),
    validar: validarCPF,
    mensagem: "Insira um CPF válido"
  },
  {
    input: document.getElementById("nascimento"),
    erro: document.getElementById("erro-nascimento"),
    validar: validarDataNascimento,
    mensagem: "Insira uma data de nascimento válida"
  }
];

function validarCampo(campo) {
  const container = campo.input.closest(".campo");
  const valido = campo.validar(campo.input.value);

  container.classList.toggle("invalido", !valido);
  campo.erro.textContent = valido ? "" : campo.mensagem;

  return valido;
}

campos.forEach((campo) => {
  campo.input.addEventListener("blur", () => validarCampo(campo));

  campo.input.addEventListener("input", () => {
    if (campo.input.closest(".campo").classList.contains("invalido")) {
      validarCampo(campo);
    }
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const resultados = campos.map(validarCampo);
  const tudoValido = resultados.every(Boolean);

  if (tudoValido) {
    alert("Inscrição realizada com sucesso!");
    form.reset();
  } else {
    const primeiroInvalido = campos.find((c) =>
      c.input.closest(".campo").classList.contains("invalido")
    );
    primeiroInvalido.input.focus();
  }
});