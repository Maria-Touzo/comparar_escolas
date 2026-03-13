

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

    console.log(`\n=== UNIDADE: ${this.cidade} ===`);
    console.log(`Status Atual: ${statusTexto}`);
    console.log(`Idade: ${this.idade} anos | cursos: ${this.qtdeCusos}`)
    console.log(`===========================================`)
}
    
}

/* 🚨NÃO ALTERAR A CLASSE 🚨 */

/* SUGESTÃO DE LÓGICA PARA O DESENVOLVIMENTO */

/* ===== OBTER ELEMENTOS ===== */
const inputCidadeA = document.querySelectorAll(".unidade__input-unidadeA__cidade")
const inputCodigoA = document.querySelectorAll(".unidade__input-unidadeA__codigo")
const inputAnoA = document.querySelectorAll(".unidade__input-unidadeA__ano")
const inputCursosA = document.querySelectorAll(".unidade__input-unidadeA__cursos")

// Elementos unidade B
const inputCidadeB =  document.querySelectorAll(".unidade__input-unidadeB__cidade")
const inputCodigoB = document.querySelectorAll(".unidade__input-unidadeB__codigo")
const inputAnoB = document.querySelectorAll(".unidade__input-unidadeB__ano")
const inputCursosB = document.querySelectorAll(".unidade__input-unidadeB__cursos")

/* ===== FUNÇÃO DE VALIDAÇÃO ===== */


/* ===== INSTANCIAR ESCOLA A ===== */
const escolaA = new Senai(360, 'Campinas', 1930, 500);

/* ===== INSTANCIAR ESCOLA B ===== */
const escolaB = new Senai(180, 'Brotas', 1992, 1000);

/* ===== RELATÓRIO DE COMPARAÇÃO ===== */
const compararEscolas = (e1, e2) => {
  console.log(`> Comparando ofertas de curso: ${e1.cidade} vs ${e2.cidade}`)

  if (e1.qtdeCusos > e2.qtdeCusos) {
      console.log(`Resultado: O SENAI ${e1.cidade} possui mais cursos.`);
  } else if (e2.qtdeCusos > e1.qtdeCusos) {
      console.log(`Resultado: O SENAI ${e2.cidade} possui mai cursos.`);
  } else {
      console.log(`Resultado: Ambas as unidades possuem a mesma quantidade e cursos.`);
  }
  console.log(`Status: ${e1.cidade} (${e1.qtdeCusos}) | ${e2.cidade} (${e2.qtdeCusos}) \n`);
}

/* ===== NOVA CONSULTA ===== */


