import { useState } from 'react';

export function PedidoForm({ onPedidoCreado }) {
    const [form, setForm] = useState({
        codigo: '',
        cliente: '',
        categoria: '',
        cantidad: '',
        precio_unitario: ''
    });
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await onPedidoCreado({
                codigo: form.codigo,
                cliente: form.cliente,
                categoria: form.categoria,
                cantidad: Number(form.cantidad),
                precio_unitario: Number(form.precio_unitario)
            });

            setForm({
                codigo: '',
                cliente: '',
                categoria: '',
                cantidad: '',
                precio_unitario: ''
            });
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="form-card">
            <h2>Registrar Nuevo Pedido</h2>

            {error && <div className="alert-error">{error}</div>}

            <div className="form-grid">
                <input
                    type="text"
                    name="codigo"
                    placeholder="Código (ej. PED-123)"
                    value={form.codigo}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="cliente"
                    placeholder="Cliente (ej. Ana Perez)"
                    value={form.cliente}
                    onChange={handleChange}
                    required
                />
                <input
                    type="text"
                    name="categoria"
                    placeholder="Categoría (ej. Alimentos)"
                    value={form.categoria}
                    onChange={handleChange}
                    required
                />
                <input
                    type="number"
                    name="cantidad"
                    placeholder="Cantidad (> 0)"
                    value={form.cantidad}
                    onChange={handleChange}
                    required
                />
                <input
                    type="number"
                    step="0.01"
                    name="precio_unitario"
                    placeholder="Precio unitario (>= 0)"
                    value={form.precio_unitario}
                    onChange={handleChange}
                    required
                />
                <button type="submit">Guardar Pedido</button>
            </div>
        </form>
    );
}