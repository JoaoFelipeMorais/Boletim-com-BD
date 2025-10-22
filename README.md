# 📘 Projeto: Boletim Escolar com TypeScript e PostgreSQL

Este projeto é um exemplo prático de como criar uma aplicação em **TypeScript** que coleta notas de alunos via terminal e salva as informações em um banco de dados **PostgreSQL**.

---

## 🧩 Funcionalidades

- Solicita dados do aluno (nome, idade e série)
- Coleta 8 notas para **Matemática**, **Geografia** e **História**
- Calcula a média de cada matéria e a **média geral**
- Salva todas as informações no banco de dados PostgreSQL

---

## ⚙️ Tecnologias utilizadas

- [Node.js](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [PostgreSQL](https://www.postgresql.org/)
- [readline-sync](https://www.npmjs.com/package/readline-sync)
- [pg (node-postgres)](https://www.npmjs.com/package/pg)

---

## 🛠️ Configuração do Banco de Dados

Crie o banco de dados PostgreSQL e a tabela:

```sql
CREATE DATABASE db_profedu;

\c db_profedu

CREATE TABLE notas (
  id SERIAL PRIMARY KEY,
  aluno VARCHAR(100),
  idade INT,
  serie VARCHAR(20),
  notas_mat NUMERIC[],
  notas_geo NUMERIC[],
  notas_hist NUMERIC[],
  media_mat NUMERIC,
  media_geo NUMERIC,
  media_hist NUMERIC,
  media_geral NUMERIC
);
```

---

## 📦 Instalação do projeto

1. Clone o repositório:
   ```bash
   git clone https://github.com/seuusuario/boletim-escolar-typescript.git
   cd boletim-escolar-typescript
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Instale os pacotes adicionais necessários:
   ```bash
   npm install readline-sync pg
   ```

4. Compile o TypeScript (se estiver usando arquivos `.ts`):
   ```bash
   npx tsc
   ```

---

## ⚡ Arquivos principais

### `boletim.ts`
```ts
import * as readline from "readline-sync";
import { pool } from "./db.js";

async function main() {
    const aluno = readline.question("Digite o nome do aluno: ");
    const idade = Number(readline.question("Idade: "));
    const serie = readline.question("Serie: ");
    const notas_mat: number[] = [];
    const notas_geo: number[] = [];
    const notas_hist: number[] = [];

    console.log("Digite as notas de matematica: ");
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
    const media_geo = calcularMedia(notas_geo);
    const media_hist = calcularMedia(notas_hist);
    const media_geral = Number(((media_mat + media_geo + media_hist) / 3).toFixed(2));

    await salvarNotas(aluno, idade, serie, notas_mat, notas_geo, notas_hist, media_mat, media_geo, media_hist, media_geral);
    console.log("\n✅ Notas salvas no banco com sucesso!");
    process.exit();
}

function calcularMedia(notas: number[]): number {
    const soma = notas.reduce((a, b) => a + b, 0);
    return Number((soma / notas.length).toFixed(2));
}

async function salvarNotas(aluno: string, idade: number, serie: string, notas_mat: number[], notas_geo: number[], notas_hist: number[], media_mat: number, media_geo: number, media_hist: number, media_geral: number) {
    const query = `
    INSERT INTO notas (aluno, idade, serie, notas_mat, notas_geo, notas_hist, media_mat, media_geo, media_hist, media_geral)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
  `;
    await pool.query(query, [aluno, idade, serie, notas_mat, notas_geo, notas_hist, media_mat, media_geo, media_hist, media_geral]);
}

main().catch((err) => {
    console.error("❌ Erro:", err);
    process.exit(1);
});
```

---

### `db.ts`
```ts
const { Pool } = require('pg');

export const pool = new Pool({
  user: 'aluno',
  host: 'localhost',
  database: 'db_profedu',
  password: '102030',
  port: 5433,
});
```

---

## 🚀 Execução do projeto

Execute o código usando `ts-node`:

```bash
npx ts-node boletim.ts
```

Ou, se compilado para JavaScript:

```bash
node boletim.js
```

---

## Autores

- **Ekaterini Kotsis Milani** – RA: 2510337  
- **Isabeli Rosa de Medeiros** – RA: 2503388  
- **Raul dos Santos Machado** – RA: 2521975  
- **João Felipe Morais** - RA: 2508893
- **Ana Carolina Santos** - RA: 2506285

---

*Projeto desenvolvido para fins educacionais, com foco em prática de lógica, TypeScript e manipulação de dados.*
