import React, { useEffect, useState } from 'react';
import { getFacturas } from '../servicios/FacturaServicio';

export const FacturaLista = () => {
  const [facturas, setFacturas] = useState([]);

  useEffect(() => {
    const fetchFacturas = async () => {
      const data = await getFacturas();
      setFacturas(data);
    };
    fetchFacturas();
  }, []);

  return (
    <div className="mt-4">
      <h2>Lista de Facturas</h2>
      {facturas.map((factura) => (
        <div key={factura._id} className="card mb-3">
          <div className="card-body">
            <h5 className="card-title">Cédula: {factura.cedula}</h5>
            <p className="card-text">
              <strong>Fecha:</strong> {new Date(factura.fechaEmision).toLocaleDateString()} <br />
              <strong>Total:</strong> ${factura.totalFactura?.toFixed(2)}
            </p>

            <h6>Consumo</h6>
            <ul className="list-group mb-2">
              <li className="list-group-item">Promedio: {factura.consumo?.promedio ?? "-"} m³</li>
              <li className="list-group-item">Actual: {factura.consumo?.actual ?? "-"} m³</li>
              {factura.consumo?.historial?.map((h, idx) => (
                <li key={idx} className="list-group-item">
                  {h.mes}: {h.valor} m³
                </li>
              ))}
            </ul>

            <h6>Facturación</h6>
            <ul className="list-group">
              {factura.facturacion?.map((f, idx) => (
                <li key={idx} className="list-group-item">
                  {f.codigo} - {f.descripcion}: ${f.total} (Precio: {f.precio}, Desc: {f.descuento})
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FacturaLista;
