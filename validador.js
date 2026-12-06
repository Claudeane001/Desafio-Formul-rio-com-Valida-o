const formInscricao = document.getElementById("formInscricao");
const statusInscricao = document.getElementById("statusFormulario");

// Máscaras de entrada
const formatarData = (texto) =>
  texto
    .replace(/\D/g, "")
    .slice(0, 8)
    .replace(/(\d{2})(\d)/, "$1/$2")
    .replace(/(\d{2})(\d)/, "$1/$2");

const formatarCpf = (texto) =>
  texto
    .replace(/\D/g, "")
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");

const formatarTelefone = (texto) =>
  texto
    .replace(/\D/g, "")
    .slice(0, 11)
    .replace(/^(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");

document.getElementById("campoNascimento").addEventListener("input", (e) => {
  e.target.value = formatarData(e.target.value);
});

document.getElementById("campoCpf").addEventListener("input", (e) => {
  e.target.value = formatarCpf(e.target.value);
});

document.getElementById("campoTelefone").addEventListener("input", (e) => {
  e.target.value = formatarTelefone(e.target.value);
});

// Validações auxiliares
function validarCpf(valor) {
  const digitos = valor.replace(/\D/g, "");
  if (digitos.length !== 11 || /^(\d)\1+$/.test(digitos)) return false;

  const calcDigito = (base, peso) => {
    const soma = base
      .split("")
      .reduce((acc, num, i) => acc + Number(num) * (peso - i), 0);
    const resto = (soma * 10) % 11;
    return resto === 10 ? 0 : resto;
  };

  return (
    calcDigito(digitos.slice(0, 9), 10) === Number(digitos[9]) &&
    calcDigito(digitos.slice(0, 10), 11) === Number(digitos[10])
  );
}

function validarDataNascimento(valor) {
  const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(valor.trim());
  if (!partes) return false;

  const dia = Number(partes[1]);
  const mes = Number(partes[2]);
  const ano = Number(partes[3]);
  const data = new Date(ano, mes - 1, dia);

  return (
    ano >= 1900 &&
    data <= new Date() &&
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia
  );
}

// Regras de validação dos campos
const regras = {
  campoNome: (el) => {
    const palavras = el.value.trim().split(/\s+/);
    if (palavras.length < 2 || palavras[1].length < 2) {
      return "Insira um nome completo válido";
    }
    return "";
  },
  campoNascimento: (el) => {
    if (!validarDataNascimento(el.value)) {
      return "Insira uma data de nascimento válida";
    }
    return "";
  },
  campoCpf: (el) => {
    if (!validarCpf(el.value)) {
      return "Insira um CPF válido";
    }
    return "";
  },
  campoEmail: (el) => {
    const padraoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!padraoEmail.test(el.value.trim())) {
      return "Insira um e-mail válido";
    }
    return "";
  },
  campoTelefone: (el) => {
    const apenasNumeros = el.value.replace(/\D/g, "");
    if (apenasNumeros.length < 10) {
      return "Insira um número de telefone válido";
    }
    return "";
  },
  campoTermos: (el) => {
    if (!el.checked) {
      return "Aceite os termos para continuar";
    }
    return "";
  },
};

function conferirCampo(id) {
  const campo = document.getElementById(id);
  const aviso = document.querySelector(`[data-erro-for="${id}"]`);
  const erro = regras[id](campo);

  aviso.textContent = erro;
  campo.classList.toggle("campo__entrada--invalido", Boolean(erro));
  return !erro;
}

Object.keys(regras).forEach((id) => {
  const campo = document.getElementById(id);
  const evento = campo.type === "checkbox" ? "change" : "blur";
  campo.addEventListener(evento, () => conferirCampo(id));
});

formInscricao.addEventListener("submit", (e) => {
  e.preventDefault();
  statusInscricao.textContent = "";

  const tudoCerto = Object.keys(regras).map((id) => conferirCampo(id)).every(Boolean);
  if (tudoCerto) {
    statusInscricao.textContent = "Dados verificados com sucesso!";
  }
});

formInscricao.addEventListener("reset", () => {
  statusInscricao.textContent = "";
  Object.keys(regras).forEach((id) => {
    document.getElementById(id).classList.remove("campo__entrada--invalido");
    document.querySelector(`[data-erro-for="${id}"]`).textContent = "";
  });
});
