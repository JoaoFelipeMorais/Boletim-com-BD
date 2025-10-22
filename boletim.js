"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline-sync"));
const db_js_1 = require("./db.js");
async function main() {
    const aluno = readline.question("Digite o nome do aluno: ");
    const idade = Number(readline.question("Idade: "));
    const serie = readline.question("Serie: ");
    const notas_mat = [];
    const notas_geo = [];
    const notas_hist = [];
    console.log("Digite as notas de matematica: ");
    // Coleta das 8 notas
    for (let i = 1; i <= 8; i++) {
        const nota = readline.questionFloat(`Digite a nota ${i}: `);
        notas_mat.push(nota);
    }
    console.log("Digite as notas de Geografia: ");
    for (let i = 1; i <= 8; i++) {
        const nota = readline.questionFloat(`Digite a nota ${i}: `);
        notas_geo.push(nota);
    }
    console.log("Digite as notas de História: ");
    for (let i = 1; i <= 8; i++) {
        const nota = readline.questionFloat(`Digite a nota ${i}: `);
        notas_hist.push(nota);
    }
    const media_mat = calcularMedia(notas_mat);
    console.log(`\nMédia do aluno ${aluno} em Matemática : ${media_mat}`);
    const media_geo = calcularMedia(notas_geo);
    console.log(`\nMédia do aluno ${aluno} em Geografia : ${media_geo}`);
    const media_hist = calcularMedia(notas_hist);
    console.log(`\nMédia do aluno ${aluno} em História : ${media_hist}`);
    const media_geral = Number(((media_mat + media_geo + media_hist) / 3).toFixed(2));
    // Salva no banco
    await salvarNotas(aluno, idade, serie, notas_mat, notas_geo, notas_hist, media_mat, media_geo, media_hist, media_geral);
    console.log("\n✅ Notas salvas no banco com sucesso!");
    process.exit(); // encerra o programa
}
function calcularMedia(notas) {
    const soma = notas.reduce((a, b) => a + b, 0);
    return Number((soma / notas.length).toFixed(2));
}
async function salvarNotas(aluno, idade, serie, notas_mat, notas_geo, notas_hist, media_mat, media_geo, media_hist, media_geral) {
    const query = `
    INSERT INTO notas (aluno, idade, serie, notas_mat,notas_geo, notas_hist, media_mat, media_geo, media_hist, media_geral)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
  `;
    await db_js_1.pool.query(query, [aluno, idade, serie, notas_mat, notas_geo, notas_hist, media_mat, media_geo, media_hist, media_geral]);
}
main().catch((err) => {
    console.error("❌ Erro:", err);
    process.exit(1);
});
//# sourceMappingURL=boletim.js.map