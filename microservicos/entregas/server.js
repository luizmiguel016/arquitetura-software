const express = require("express");

const app = express();

const PORT = process.env.PORT || 3004;

app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({
        servico: "Entregas",
        status: "OK"
    });
});

app.listen(PORT, () => {
    console.log(`Entregas rodando na porta ${PORT}`);
});