import * as pedidoRepository from '../repositories/pedido.repository.js';

export const listarPedidos = () => {
    return pedidoRepository.obtenerTodos();
};

export const registrarPedido = (datos) => {
    const { codigo, cliente, categoria, cantidad, precio_unitario } = datos;

    if (!codigo || typeof codigo !== 'string') {
        throw new Error('El código del pedido es obligatorio.');
    }

    const codigoLimpio = codigo.trim();
    if (codigoLimpio.length < 4 || codigoLimpio[3] !== '-') {
        throw new Error('El código debe tener un guion (-) en la cuarta posición (ej. PED-123).');
    }

    if (!cliente || typeof cliente !== 'string' || cliente.trim().length === 0) {
        throw new Error('El nombre del cliente es obligatorio.');
    }

    if (!categoria || typeof categoria !== 'string' || categoria.trim().length === 0) {
        throw new Error('La categoría es obligatoria.');
    }

    const cantNum = Number(cantidad);
    if (!Number.isInteger(cantNum) || cantNum <= 0) {
        throw new Error('La cantidad debe ser un entero mayor que cero.');
    }

    const precioNum = Number(precio_unitario);
    if (Number.isNaN(precioNum) || precioNum < 0) {
        throw new Error('El precio unitario debe ser un número no negativo.');
    }

    const pedidoExistente = pedidoRepository.buscarPorCodigo(codigoLimpio);
    if (pedidoExistente) {
        throw new Error(`Ya existe un pedido con el código ${codigoLimpio}.`);
    }

    // 1. Cálculo del total
    let totalCalculado = cantNum * precioNum;

    if (cantNum > 10) {
        totalCalculado = totalCalculado * 0.90;
    }

    const categoriaLimpia = categoria.trim();
    if (/^[aeiouáéíóú]/i.test(categoriaLimpia)) {
        totalCalculado = totalCalculado - 15;
    }

    const totalFinal = Math.max(0, Number(totalCalculado.toFixed(2)));

    // 2. Cálculo del código de despacho
    const primerosTres = codigoLimpio.substring(0, 3);
    const longitudCliente = cliente.trim().length;
    const ultimoDigitoCantidad = String(cantNum).slice(-1);
    const codigoDespacho = `${primerosTres}${longitudCliente}${ultimoDigitoCantidad}`;

    const nuevoPedido = {
        codigo: codigoLimpio,
        cliente: cliente.trim(),
        categoria: categoriaLimpia,
        cantidad: cantNum,
        precio_unitario: precioNum,
        total: totalFinal,
        codigo_despacho: codigoDespacho
    };

    return pedidoRepository.guardar(nuevoPedido);
};