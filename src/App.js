import logo from './logo.svg';
import './App.css';
import FacturaLista from './componentes/FacturaLista';
import FacturaCrear from './componentes/FacturaCrear';
import 'bootstrap/dist/css/bootstrap.min.css';


function App() {
  return (
    <div className="App">
      <div className="container mt-4">
        <div className="row">
          {/* Columna izquierda: Formulario */}
          <div className="col-12 col-md-4">
            <FacturaCrear />
          </div>

          {/* Columna derecha: Lista */}
          <div className="col-12 col-md-8">
            <FacturaLista />
          </div>
        </div>
      </div>

    </div>
  );
}

export default App;
