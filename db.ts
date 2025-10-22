// Importa o módulo 'pg' (node-postgres), que permite conectar e interagir com o banco de dados PostgreSQL
const { Pool } = require('pg');

// Cria e exporta uma instância de conexão com o banco de dados PostgreSQL
// O 'Pool' gerencia múltiplas conexões de forma eficiente (ideal para aplicações que fazem várias consultas)
export const pool = new Pool({
  // Nome de usuário do PostgreSQL — deve existir no banco
  user: 'aluno',

  // Endereço do servidor PostgreSQL (localhost = seu computador)
  host: 'localhost',

  // Nome do banco de dados que a aplicação irá acessar
  database: 'db_profedu',

  // Senha do usuário especificado acima
  password: '102030',

  // Porta de conexão do PostgreSQL (por padrão é 5432, mas aqui está 5433)
  port: 5433,
});
