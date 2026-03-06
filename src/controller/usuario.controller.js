import * as usuariomodel from "../models/usuario.model.js";
import crypto from "crypto";

export async function listar(req, res) {
    const usuario = await usuariomodel.listarUsuarios();
    res.status(200).json(usuario);
}

export async function buscarPorId(req, res) {
    const id = req.params.id;

    const usuario = await usuariomodel.buscarPorId(id);

    if (!usuario) {
        return res.status(404).json({ msg: "Usuario não encontrado" });
    }

    res.status(200).json(usuario);
}

export async function criar(req, res) {

    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({ msg: "Nome, email e senha é obrigatório" });
    }

    const senha_hash = crypto
        .createHash("sha256")
        .update(senha)
        .digest("hex");

    const token = crypto.randomBytes(24).toString("hex");

    return res.status(200).json({
        msg: "Login realizado com sucesso"
    });
}