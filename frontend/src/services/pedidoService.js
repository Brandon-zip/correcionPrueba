const API_URL = 'http://localhost:3000/pedidos';

export const obtenerPedidos = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    if (!res) {
        throw new Error(data.mensaje || 'Error al obtener pedidos');
    }
    return data;
}

export const crearPedido = async (pedido) => {
    const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pedido)
    });
    const data = await res.json();
    if (!res.ok) {
        throw new Error(data.mensaje || 'Error al registrar el pedido');
    }
    return data;
};