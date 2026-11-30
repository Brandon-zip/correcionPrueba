import * as pedidoService from '../services/pedido.service.js';

export const getPedidos = (req, res) => {
    try {
        const lista = pedidoService.listarPedidos();
        res.status(200).json(lista);
    } catch (error) {
        console.error('ERROR EN GET /pedidos:', error);
        res.status(500).json({ mensaje: error.message });
    }
};

export const postPedido = (req, res) => {
    try {
        const creado = pedidoService.registrarPedido(req.body);
        res.status(201).json(creado);
    } catch (error) {
        console.error('ERROR EN POST /pedidos:', error);
        res.status(400).json({ mensaje: error.message });
    }
};