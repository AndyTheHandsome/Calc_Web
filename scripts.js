// ------------------- CALCULADORA -------------------
function adicionar(valor) {
  document.getElementById("display").value += valor;
}
function limpar() {
  document.getElementById("display").value = "";
}
function apagar() {
  let campo = document.getElementById("display");
  campo.value = campo.value.slice(0, -1);
}
function calcular() {
  let campo = document.getElementById("display");
  try {
    campo.value = eval(campo.value);
  } catch {
    campo.value = "Erro";
  }
}

// ------------------- CONVERSORES -------------------

// Temperatura (C, F, K)
function converterTemperatura() {
  let valor = parseFloat(document.getElementById("tempInput").value);
  let de = document.getElementById("tempDe").value;
  let para = document.getElementById("tempPara").value;
  let res = document.getElementById("resultadoTemp");

  if (isNaN(valor)) return res.textContent = "Digite um valor válido";

  // Converte tudo para Celsius primeiro
  let celsius;
  if (de === "C") celsius = valor;
  else if (de === "F") celsius = (valor - 32) * 5/9;
  else if (de === "K") celsius = valor - 273.15;

  let resultado;
  if (para === "C") resultado = celsius;
  else if (para === "F") resultado = (celsius * 9/5) + 32;
  else if (para === "K") resultado = celsius + 273.15;

  res.textContent = `${resultado.toFixed(2)} °${para}`;
}

// Distância (m, km, mi, yd, ft, cm)
function converterDistancia() {
  let valor = parseFloat(document.getElementById("distInput").value);
  let de = document.getElementById("distDe").value;
  let para = document.getElementById("distPara").value;
  let res = document.getElementById("resultadoDist");
  if (isNaN(valor)) return res.textContent = "Digite um valor válido";

  const metrosPorUnidade = {
    m: 1,
    km: 1000,
    cm: 0.01,
    mi: 1609.34,
    yd: 0.9144,
    ft: 0.3048
  };

  // Converte para metros
  let emMetros = valor * metrosPorUnidade[de];
  // Converte para unidade destino
  let convertido = emMetros / metrosPorUnidade[para];
  res.textContent = `${convertido.toFixed(4)} ${para}`;
}

// Velocidade (ms, kmh, mph, kn)
function converterVelocidade() {
  let valor = parseFloat(document.getElementById("velInput").value);
  let de = document.getElementById("velDe").value;
  let para = document.getElementById("velPara").value;
  let res = document.getElementById("resultadoVel");
  if (isNaN(valor)) return res.textContent = "Digite um valor válido";

  const msPorUnidade = {
    ms: 1,
    kmh: 1 / 3.6,
    mph: 0.44704,
    kn: 0.514444
  };

  // Converte para m/s
  let emMs = valor * msPorUnidade[de];
  // Converte para unidade destino
  let convertido = emMs / msPorUnidade[para];
  res.textContent = `${convertido.toFixed(3)} ${para}`;
}

// ------------------- CÁLCULOS EXTRAS -------------------
function regraDeTres() {
  let a = parseFloat(document.getElementById("a").value);
  let b = parseFloat(document.getElementById("b").value);
  let c = parseFloat(document.getElementById("c").value);
  let res = document.getElementById("resultadoRegra");
  if (isNaN(a) || isNaN(b) || isNaN(c))
    return res.textContent = "Preencha todos os campos";

  let x = (b * c) / a;
  res.textContent = `X = ${x.toFixed(2)}`;
}

function calcularIMC() {
  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);
  let res = document.getElementById("resultadoIMC");

  if (isNaN(peso) || isNaN(altura) || altura <= 0)
    return res.textContent = "Preencha corretamente";

  let imc = peso / (altura * altura);
  let status =
    imc < 18.5 ? "Abaixo do peso" :
    imc < 24.9 ? "Peso normal" :
    imc < 29.9 ? "Sobrepeso" :
    imc < 34.9 ? "Obesidade I" :
    imc < 39.9 ? "Obesidade II" : "Obesidade III";

  res.textContent = `IMC: ${imc.toFixed(2)} (${status})`;
}
