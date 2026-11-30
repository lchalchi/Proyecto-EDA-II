import { useState } from "react";
import BinarySearch from "./busquedaBinaria.jsx";
import LinearSearch from "./busquedaLineal.jsx";
import InterpolationSearch from "./busquedaIterpolacion.jsx";
import HashCollisions from "./HashCollisions.jsx";
import HashChaining from "./HashChaining.jsx";
import HashOpenAddressing from "./HashOpenAddressing.jsx";
import "./App.css";

const SIMULATIONS = [
  { id: "linear", label: "Búsqueda lineal", group: "Búsqueda", component: LinearSearch, number: "01" },
  { id: "binary", label: "Búsqueda binaria", group: "Búsqueda", component: BinarySearch, number: "02" },
  { id: "interpolation", label: "Búsqueda por interpolación", group: "Búsqueda", component: InterpolationSearch, number: "03" },
  { id: "collisions", label: "Colisiones hash", group: "Tablas hash", component: HashCollisions, number: "04" },
  { id: "chaining", label: "Encadenamiento", group: "Tablas hash", component: HashChaining, number: "05" },
  { id: "open-addressing", label: "Direccionamiento abierto", group: "Tablas hash", component: HashOpenAddressing, number: "06" },
];

export default function App() {
  const [selectedId, setSelectedId] = useState("open-addressing");
  const selectedSimulation = SIMULATIONS.find(({ id }) => id === selectedId);
  const ActiveSimulation = selectedSimulation.component;

  return (
    <div className="simulator-app">
      <aside className="simulator-sidebar">
        <nav className="simulator-navigation" aria-label="Elegir simulación">
          <p className="simulator-nav-heading">SIMULACIONES</p>
          {["Búsqueda", "Tablas hash"].map((group) => (
            <section className="simulator-nav-group" key={group} aria-label={group}>
              <h2>{group}</h2>
              {SIMULATIONS.filter((simulation) => simulation.group === group).map((simulation) => (
                <button
                  className={`simulator-nav-item${selectedId === simulation.id ? " is-active" : ""}`}
                  type="button"
                  key={simulation.id}
                  onClick={() => setSelectedId(simulation.id)}
                  aria-current={selectedId === simulation.id ? "page" : undefined}
                >
                  <span className="simulator-nav-number">{simulation.number}</span>
                  <span>{simulation.label}</span>
                </button>
              ))}
            </section>
          ))}
        </nav>

        <p className="simulator-sidebar-footer">Explora paso a paso</p>
      </aside>

      <main className="simulator-content">
        <div className="simulator-stage" key={selectedId}>
          <ActiveSimulation />
        </div>
      </main>
    </div>
  );
}
