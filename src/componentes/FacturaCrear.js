import React, { useState } from 'react';
import { subirArchivo } from '../servicios/FacturaServicio';

const FacturaCrear = ({ onPdfCargado }) => {
  const [archivo, setArchivo] = useState(null);

  const handleFileChange = (e) => {
    setArchivo(e.target.files[0]);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (archivo) {
      try {
        const data = await subirArchivo(archivo);
        alert(`Archivo ${archivo.name} cargado y procesado exitosamente`);

        if (onPdfCargado) {
          onPdfCargado(data.factura); // 👈 ahora recibes la factura real del backend
        }

        setArchivo(null);
      } catch (error) {
        console.error(error);
        alert("Error al subir el archivo");
      }
    }
  };

  return (
    <form onSubmit={handleUpload} className="p-3 border rounded bg-light">
      <h2 className="mb-3">Cargar PDF</h2>
      <div className="mb-3">
        <input
          type="file"
          accept="application/pdf,image/*"
          className="form-control"
          onChange={handleFileChange}
        />
        {archivo && archivo.type.startsWith("image/") && (
          <img
            src={URL.createObjectURL(archivo)}
            alt="Vista previa"
            className="img-fluid mt-2"
          />
        )}
      </div>
      <button type="submit" className="btn btn-primary">Subir</button>
    </form>
  );
};

export default FacturaCrear;
