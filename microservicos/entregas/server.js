const express = require("express");
const mongoose = require("mongoose");
const connectDB = require("./db");

const app = express();

const PORT = process.env.PORT || 3004;

app.use(express.json());

const STATUS_ENTREGA = [
    "PREPARANDO",
    "ENVIADO",
    "EM_TRANSITO",
    "ENTREGUE",
    "CANCELADO"
];

const entregaSchema = new mongoose.Schema({
    pedido_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    endereco: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: String,
        enum: STATUS_ENTREGA,
        default: "PREPARANDO",
        required: true
    },
    codigo_rastreio: {
        type: String,
        required: true
    }
});

const Entrega = mongoose.model("Entrega", entregaSchema);

app.get("/health", (req, res) => {
    res.status(200).json({
        servico: "Entregas",
        status: "OK"
    });
});

const iniciarServidor = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Entregas rodando na porta ${PORT}`);
    });
};

iniciarServidor();