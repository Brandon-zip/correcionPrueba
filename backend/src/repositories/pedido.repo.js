import db from '../database/db.js';

export const obtenerTodos = () => {
    return db.prepare('SELECT * FROM pedidos').all();
};

export const buscarPorCodigo = (codigo) => {
    return db.prepare('SELECT * FROM pedidos WHERE codigo = ?').get(codigo);
};

export const guardar = (pedido) => {
    const stmt = db.prepare(`
        INSERT INTO pedidos (codigo, cliente, categoria, cantidad, precio_unitario, total, codigo_despacho)
        VALUES (@codigo, @cliente, @categoria, @cantidad, @precio_unitario, @total, @codigo_despacho)
    `);
    stmt.run(pedido);
    return pedido;
};