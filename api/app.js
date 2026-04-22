const { createApp } = require("./src/appFactory");
const { initDatabase } = require("./src/db/initDatabase");

const PORT = process.env.PORT || 3000;
const app = createApp();

async function start() {
  await initDatabase();
  app.listen(PORT, () => {
    console.log(`API rodando na porta ${PORT}`);
  });
}

start().catch((error) => {
  console.error("Falha ao iniciar API:", error);
  process.exit(1);
});