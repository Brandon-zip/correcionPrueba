export function PedidoList({ pedidos }) {
    if (!Array.isArray(pedidos) || pedidos.length === 0) {
        return <p className="empty-text">No hay pedidos registrados en la base de datos.</p>;
    }

    return (
        <div className="pedidos-grid">
            {pedidos.map((pedido) => {
                const superaLimite = pedido.total > 500;

                return (
                    <div
                        key={pedido.codigo}
                        className={`pedido-card ${superaLimite ? 'pedido-alerta' : ''}`}
                    >
                        <div className="pedido-header">
                            <span className="badge-codigo">{pedido.codigo}</span>
                            <span className="badge-despacho">Despacho: {pedido.codigo_despacho}</span>
                        </div>

                        <p><strong>Cliente:</strong> {pedido.cliente}</p>
                        <p><strong>Categoría:</strong> {pedido.categoria}</p>
                        <p><strong>Detalle:</strong> {pedido.cantidad} x ${pedido.precio_unitario.toFixed(2)}</p>
                        <p className="pedido-total"><strong>Total:</strong> ${pedido.total.toFixed(2)}</p>

                        {superaLimite && (
                            <div className="alerta-monto">
                                <span>WARNING</span>
                                <span>El pedido supera los USD 500</span>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}