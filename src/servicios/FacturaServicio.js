import axios from "axios";
const API_URL = "http://localhost:5000/api/facturas";
const API_UPLOAD = "http://localhost:5000/api/upload"; 

export const getFacturas = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createFactura = async (factura) => {
  const response = await axios.post(API_URL, factura);
  return response.data;
}

export const subirArchivo = async (archivo) => {
  const formData = new FormData();
  formData.append("file", archivo); // debe llamarse "file"

  const response = await axios.post(API_UPLOAD, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data; // devuelve { archivo, factura }
};