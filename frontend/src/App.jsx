import { useEffect, useState } from 'react';
import { obtenerPedidos, crearPedido } from './services/pedidoService';
import { PedidoForm } from './components/PedidoForm';
import { PedidoList } from './components/PedidoList';
import './App.css';

function App() {
  const [pedidos, setPedidos] = useState([]);
  const [errorCarga, setErrorCarga] = useState('');

  useEffect(() => {
    obtenerPedidos()
      .then((data) => setPedidos(data))
      .catch((err) => setErrorCarga(err.message));
  }, []);

  const handleAgregarPedido = async (nuevoPedido) => {
    const pedidoGuardado = await crearPedido(nuevoPedido);
    setPedidos((prev) => [...prev, pedidoGuardado]);
  };

  return (
    <div className="container">
      <h1>Gestión de Pedidos - Distribuidora</h1>
      {errorCarga && <div className="alert-error">{errorCarga}</div>}
      <PedidoForm onPedidoCreado={handleAgregarPedido} />
      <h2>Listado de Pedidos</h2>
      <PedidoList pedidos={pedidos} />
    </div>
  );
}

export default App;