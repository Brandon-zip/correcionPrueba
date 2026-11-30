import * as pedidoService from '../services/pedido.service.js';

export const getPedidos = (req, res) => {
    try {
        const lista = pedidoService.listarPedidos();
        res.status(200).json(lista);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al consultar pedidos' });
    }
};

export const postPedido = (req, res) => {
    try {
        const creado = pedidoService.registrarPedido(req.body);
        res.status(201).json(creado);
    } catch (error) {
        res.status(400).json8({ mensaje: error.message });
    }
};