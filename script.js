// ======== SELETORES ========
const entradas = document.getElementById("entradas");
const saidas = document.getElementById("saidas");
const total = document.getElementById("total");

const inputValor = document.getElementById("inputValor");
const inputRemover = document.getElementById("inputRemove");
const descricao = document.getElementById("descricao");

const btnAdicionar = document.getElementById("btnAdicionar");
const btnRemover = document.getElementById("btnRemover");

const lista = document.getElementById("lista");
const ulValor = document.getElementById("ulvalor");
const valordados = document.getElementById("valordados");

// ======== VARIÁVEIS DE CONTROLE ========
let dados = [];
let totalEntradas = 0;
let soma = 0
let totalSaidas = [];


// ======== FUNÇÃO PARA ATUALIZAR TOTAIS ========


// ======== ADICIONAR DESCRIÇÃO E VALOR ========
function adicionarDescricao() {
  const valor = parseFloat(inputValor.value);
  const textoDescricao = descricao.value.trim();



  if (textoDescricao === "" || isNaN(valor)) {
    alert("Preencha a descrição e o valor!");
    return;
  }

  // Salva o novo item
  dados.push({ descricao: textoDescricao, valor: valor });
  totalEntradas += valor;

  // Atualiza listas visuais
  atualizarLista();
  atualizarTotais();

  // Limpa os inputs
  inputValor.value = "";
  descricao.value = "";
}

// ======== ATUALIZAR LISTA NA TELA ========
function atualizarLista() {
  lista.innerHTML = "";
  ulValor.innerHTML = "";

  dados.forEach((item) => {
    const liDescricao = document.createElement("li");
    const liValor = document.createElement("li");

    liDescricao.innerText = item.descricao;
    liValor.innerText = "R$ " + item.valor.toFixed(2);

    lista.appendChild(liDescricao);
    ulValor.appendChild(liValor);
  });
}

// ======== REMOVER VALOR ========
function removerValor() {
  const valorRemover = parseFloat(inputRemover.value.trim());

  if (inputRemover.value.trim() === "") {
  return;
}

      if(isNaN(valorRemover || valorRemover === 0)){
      alert("Coloque numeros e nao letras!")
      return
    }

      
     totalSaidas.push(valorRemover)

     soma = 0
    
    totalSaidas.forEach(item => {
      soma += item
    })

    console.log(soma)



  if (totalEntradas === 0) {
    alert("Adicione uma entrada antes de remover um valor!");
    inputRemover.value = "";
    return;
  }

  inputRemover.value = "";
  atualizarTotais();
  


}

function atualizarTotais() {
  const totalGeral = totalEntradas - soma;

  entradas.innerText = "R$ " + totalEntradas.toFixed(2);
  saidas.innerText = "R$ " + soma.toFixed(2);
  total.innerText = "R$ " + totalGeral.toFixed(2);
}

// ======== EVENTOS ========
btnAdicionar.addEventListener("click", adicionarDescricao);
btnRemover.addEventListener("click", removerValor);
