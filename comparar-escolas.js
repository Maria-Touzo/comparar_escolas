

/* 🚨NÃO ALTERAR A CLASSE 🚨 */

class Senai {
  constructor(codigo, cidade, anoConstrucao, qtdeCursos) {
    this.codigo = codigo;
    this.cidade = cidade;
    this.anoConstrucao = anoConstrucao;
    this.qtdeCursos = qtdeCursos;
    this.idade = new Date().getFullYear() - anoConstrucao;
    this.statusFuncionamento = false;
  }

  /* ===== ABRIR ESCOLA ===== */
  abrirEscola() {
      this.statusFuncionamento = true;
    }


/* ===== FECHAR ESCOLA ===== */
  fecharEscola() {
    this.statusFuncionamento = false;
}


  dadosEscola(){
    /* Usamos um operador ternário para exibir o status de forma amigável  */
    const statusTexto = this.statusFuncinamento ? "ABERTO" : "FECHADO";

   (`\n=== UNIDADE: ${this.cidade} ===`);
    (`Status Atual: ${statusTexto}`);
    (`Idade: ${this.idade} anos | cursos: ${this.qtdeCusos}`)
    (`===========================================`)
}
    
}

/* 🚨NÃO ALTERAR A CLASSE 🚨 */

/* SUGESTÃO DE LÓGICA PARA O DESENVOLVIMENTO */

/* ===== OBTER ELEMENTOS ===== */
const inputCidadeA = document.querySelector(".unidadeA__cidade")
const inputCodigoA = document.querySelector(".unidadeA__codigo")
const inputAnoA = document.querySelector(".unidadeA__ano")
const inputCursosA = document.querySelector(".unidadeA__cursos")

// Elementos unidade B
const inputCidadeB =  document.querySelector(".unidadeB__cidade")
const inputCodigoB = document.querySelector(".unidadeB__codigo")
const inputAnoB = document.querySelector(".unidadeB__ano")
const inputCursosB = document.querySelector(".unidadeB__cursos")

/* ===== FUNÇÃO DE VALIDAÇÃO ===== */

const cddA = inputCidadeA.value
const codA = inputCodigoA.value
const anoA = inputAnoA.value
const cursoA = inputCursosA.value

if (cddA == "" || codA == "" || anoA == "" || cursoA == ""){
  const inputMensagemA = document.querySelector(".unidadeA__mensagem")
  inputMensagemA.textContent = "Preencha todos os campos para criar a escola."
}
  
const cddB = inputCidadeB.value
const codB = inputCodigoB.value
const anoB = inputAnoB.value
const cursoB = inputCursosB.value

if (cddB == "" || codB == "" || anoB == "" || cursoB == ""){
  const inputMensagemB = document.querySelector(".unidadeB__mensagem")
  inputMensagemB.textContent = "Preencha todos os campos para criar a escola." 
}

/* ===== INSTANCIAR ESCOLA A ===== */
const escolaA = new Senai(inputCidadeA, inputCodigoA, inputAnoA, inputCursosA);

/* ===== INSTANCIAR ESCOLA B ===== */
const escolaB = new Senai(inputCidadeB, inputCodigoB, inputAnoB, inputCursosB);

/* ===== RELATÓRIO DE COMPARAÇÃO ===== */
const botao_comparar = document.querySelector(".botao botao--comparar").addEventListener("click", compararEscolas)
const compararEscolas = (eA, eB) => {
  (`> Comparando ofertas de curso: ${eA.cidade} vs ${eB.cidade}`)

  if (eA.qtdeCusos > eB.qtdeCusos) {
      `Resultado: O SENAI ${eA.cidade} possui mais cursos.`;
  } else if (eA.qtdeCusos > eB.qtdeCusos) {
      `Resultado: O SENAI ${eB.cidade} possui mai cursos.`;
  } else {
      `Resultado: Ambas as unidades possuem a mesma quantidade e cursos.`;
  }
 (`Status: ${eA.cidade} (${eA.qtdeCusos}) | ${eB.cidade} (${eB.qtdeCusos}) \n`);
}

/* ===== NOVA CONSULTA ===== */


