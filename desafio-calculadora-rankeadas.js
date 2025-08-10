/**
 * # 2️⃣ Calculadora de partidas Rankeadas
 *
 * O Que foi utilizado:
 * - Variáveis
 * - Operadores
 * - Estruturas de decisões
 * - Funções
 */

/**
 * Calcula o saldo de vitórias e determina o nível do herói com base no número de vitórias.
 * @param {number} vitorias - A quantidade de vitórias do jogador.
 * @param {number} derrotas - A quantidade de derrotas do jogador.
 * @returns {{saldo: number, nivel: string}} Um objeto contendo o saldo de vitórias e o nível.
 */
function calcularNivelRankeado(vitorias, derrotas) {
  // Calcula o saldo de Rankeadas (vitórias - derrotas)
  const saldoVitorias = vitorias - derrotas;

  let nivel;

  // Estrutura de decisão para determinar o nível com base no número de vitórias.
  // A estrutura if/else if/else garante que apenas uma condição seja atendida.
  if (vitorias < 10) {
    nivel = 'Ferro';
  } else if (vitorias <= 20) {
    nivel = 'Bronze';
  } else if (vitorias <= 50) {
    nivel = 'Prata';
  } else if (vitorias <= 80) {
    nivel = 'Ouro';
  } else if (vitorias <= 90) {
    nivel = 'Diamante';
  } else if (vitorias <= 100) {
    nivel = 'Lendário';
  } else {
    // Se vitórias for maior ou igual a 101
    nivel = 'Imortal';
  }

  // Retorna os valores calculados para serem usados na mensagem de saída
  return { saldo: saldoVitorias, nivel: nivel };
}

// --- Exemplo de Uso ---

// 1. Defina a quantidade de vitórias e derrotas do herói
const vitoriasDoHeroi = 195;
const derrotasDoHeroi = 10;

// 2. Chama a função e armazena o resultado (que é um objeto com saldo e nível)
const resultado = calcularNivelRankeado(vitoriasDoHeroi, derrotasDoHeroi);

// 3. Monta e exibe a mensagem de saída formatada
console.log(
  `O Herói tem de saldo de **${resultado.saldo}** está no nível de **${resultado.nivel}**`
);
// Saída esperada: O Herói tem de saldo de **85** está no nível de **Lendário**
