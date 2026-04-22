const express = require("express");
const axios = require("axios");

const app = express();
const API_BASE_URL = process.env.API_BASE_URL || "http://localhost:3000";
const PORT = process.env.PORT || 3001;

app.use(express.static("public"));
app.use(express.json());

app.all("/api/*splat", async (req, res) => {
  try {
    const targetPath = req.path.replace(/^\/api/, "");
    const url = `${API_BASE_URL}${targetPath}`;
    const response = await axios({
      method: req.method,
      url,
      data: req.body,
      params: req.query
    });
    return res.status(response.status).json(response.data);
  } catch (error) {
    const status = error.response?.status || 500;
    const payload = error.response?.data || { error: "Falha no proxy da API" };
    return res.status(status).json(payload);
  }
});

app.listen(PORT, () => {
  console.log(`Web rodando na porta ${PORT}`);
});
