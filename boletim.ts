// Importa o módulo readline-sync para permitir entrada de dados via terminal
import * as readline from "readline-sync";

// Importa o objeto `pool` (conexão com o banco PostgreSQL) do arquivo db.js
import { pool } from "./db.js";

// Função principal assíncrona que executa o programa
async function main() {

    // Solicita o nome do aluno via terminal
    const aluno = readline.question("Digite o nome do aluno: ");
    // Solicita a idade e converte para número
    const idade = Number(readline.question("Idade: "));
    // Solicita a série do aluno (ex: 1º ano, 8ª série, etc)
    const serie = readline.question("Serie: ");

    // Criação de três arrays para armazenar as notas de cada matéria
    const notas_mat: number[] = [];
    const notas_geo: number[] = [];
    const notas_hist: number[] = [];

    // --- COLETA DE NOTAS DE MATEMÁTICA ---
    console.log("Digite as notas de matematica: ");
    for (let i = 1; i <= 8; i++) {
        // Solicita cada nota individualmente (float)
        const nota = readline.questionFloat(`Digite a nota ${i}: `);
        // Armazena a nota no array de matemática
        notas_mat.push(nota);
    }

    // --- COLETA DE NOTAS DE GEOGRAFIA ---
    console.log("Digite as notas de Geografia: ");
    for (let i = 1; i <= 8; i++) {
        const nota = readline.questionFloat(`Digite a nota ${i}: `);
        notas_geo.push(nota);
    }

    // --- COLETA DE NOTAS DE HISTÓRIA ---
    console.log("Digite as notas de História: ");
    for (let i = 1; i <= 8; i++) {
        const nota = readline.questionFloat(`Digite a nota ${i}: `);
        notas_hist.push(nota);
    }

    // --- CÁLCULO DAS MÉDIAS ---
    // Calcula a média das notas de matemática
    const media_mat = calcularMedia(notas_mat);
    console.log(`\nMédia do aluno ${aluno} em Matemática : ${media_mat}`);

    // Calcula a média das notas de geografia
    const media_geo = calcularMedia(notas_geo);
    console.log(`\nMédia do aluno ${aluno} em Geografia : ${media_geo}`);

    // Calcula a média das notas de história
    const media_hist = calcularMedia(notas_hist);
    console.log(`\nMédia do aluno ${aluno} em História : ${media_hist}`);

    // Calcula a média geral (média das médias)
    const media_geral = Number(((media_mat + media_geo + media_hist) / 3).toFixed(2));

    // --- SALVAR OS DADOS NO BANCO DE DADOS ---
    // Chama a função para inserir os dados na tabela "notas"
    await salvarNotas(
        aluno, idade, serie,
        notas_mat, notas_geo, notas_hist,
        media_mat, media_geo, media_hist, media_geral
    );

    console.log("\n✅ Notas salvas no banco com sucesso!");

    // Encerra o programa após salvar
    process.exit();
}

// Função que calcula a média de um array de notas
function calcularMedia(notas: number[]): number {
    // Soma todas as notas usando reduce
    const soma = notas.reduce((a, b) => a + b, 0);
    // Divide pela quantidade de notas e arredonda para 2 casas decimais
    return Number((soma / notas.length).toFixed(2));
}

// Função responsável por salvar os dados no banco PostgreSQL
async function salvarNotas(
    aluno: string,
    idade: number,
    serie: string,
    notas_mat: number[],
    notas_geo: number[],
    notas_hist: number[],
    media_mat: number,
    media_geo: number,
    media_hist: number,
    media_geral: number
) {
    // Query SQL para inserir os dados na tabela "notas"
    const query = `
    INSERT INTO notas (
        aluno, idade, serie,
        notas_mat, notas_geo, notas_hist,
        media_mat, media_geo, media_hist, media_geral
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
  `;

    // Executa a query com os valores informados
    await pool.query(query, [
        aluno, idade, serie,
        notas_mat, notas_geo, notas_hist,
        media_mat, media_geo, media_hist, media_geral
    ]);
}

// Executa a função principal e captura erros (caso o banco falhe, por exemplo)
main().catch((err) => {
    console.error("❌ Erro:", err);
    process.exit(1);
});
