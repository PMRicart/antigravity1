import { useState } from 'react';
import './index.css';

function App() {
  const [objetivoMensual, setObjetivoMensual] = useState<string>('');
  const [gastosMensuales, setGastosMensuales] = useState<string>('');
  const [horasFacturables, setHorasFacturables] = useState<string>('');
  const [margenImpuestos, setMargenImpuestos] = useState<string>('');
  const [horasProyecto, setHorasProyecto] = useState<string>('');

  const targetMonthly = parseFloat(objetivoMensual) || 0;
  const expenses = parseFloat(gastosMensuales) || 0;
  const hours = parseFloat(horasFacturables) || 0;
  const taxMargin = parseFloat(margenImpuestos) || 0;
  const projectHours = parseFloat(horasProyecto) || 0;

  const ingresosNecesarios = targetMonthly + expenses;
  
  // Evitar NaN / Infinity
  let tarifaHora = 0;
  if (hours > 0) {
    tarifaHora = (ingresosNecesarios / hours) * (1 + taxMargin / 100);
  }

  const tarifaDia = tarifaHora * 8;
  const precioProyecto = tarifaHora * projectHours;

  const formatEUR = (value: number) => {
    return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(value);
  };

  const propuestaTexto = horasProyecto && projectHours > 0 && tarifaHora > 0
    ? `Hola,\n\nSegún los requerimientos discutidos, el tiempo estimado para este proyecto es de ${projectHours} horas.\n\nEl presupuesto total sería de ${formatEUR(precioProyecto)} (impuestos incluidos según el margen establecido).\n\nQuedo a tu disposición para cualquier consulta.`
    : '';

  return (
    <div className="app-container">
      <div className="calculator-card glass-panel">
        <header className="header">
          <h1>Calculadora de Precio/Hora</h1>
          <p className="subtitle">Estima el valor de tu tiempo de forma precisa.</p>
        </header>

        <main className="form-section">
          <div className="input-group">
            <label htmlFor="target">Objetivo Mensual (Neto)</label>
            <div className="input-wrapper">
              <span className="currency-symbol">€</span>
              <input 
                type="number" 
                id="target" 
                placeholder="0.00" 
                value={objetivoMensual}
                onChange={(e) => setObjetivoMensual(e.target.value)}
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="expenses">Gastos Mensuales Fijos</label>
            <div className="input-wrapper">
              <span className="currency-symbol">€</span>
              <input 
                type="number" 
                id="expenses" 
                placeholder="0.00" 
                value={gastosMensuales}
                onChange={(e) => setGastosMensuales(e.target.value)}
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="hours">Horas Facturables (al mes)</label>
            <div className="input-wrapper">
              <input 
                type="number" 
                id="hours" 
                placeholder="160" 
                value={horasFacturables}
                onChange={(e) => setHorasFacturables(e.target.value)}
              />
              <span className="unit-label">h</span>
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="tax">Margen de Impuestos (%)</label>
            <div className="input-wrapper">
              <input 
                type="number" 
                id="tax" 
                placeholder="21" 
                value={margenImpuestos}
                onChange={(e) => setMargenImpuestos(e.target.value)}
              />
              <span className="unit-label">%</span>
            </div>
          </div>

          <div className="divider"></div>

          <div className="input-group">
            <label htmlFor="project">Horas Estimadas del Proyecto</label>
            <div className="input-wrapper">
              <input 
                type="number" 
                id="project" 
                placeholder="0" 
                value={horasProyecto}
                onChange={(e) => setHorasProyecto(e.target.value)}
              />
              <span className="unit-label">h</span>
            </div>
          </div>
        </main>

        <section className="results-section">
          <h2>Tus Tarifas</h2>
          
          <div className="rates-grid">
            <div className="rate-item">
              <span className="rate-label">Por Hora</span>
              <span className="rate-value">{formatEUR(tarifaHora)}</span>
            </div>
            <div className="rate-item">
              <span className="rate-label">Por Día (8h)</span>
              <span className="rate-value">{formatEUR(tarifaDia)}</span>
            </div>
            <div className="rate-item highlight">
              <span className="rate-label">Presupuesto Proyecto</span>
              <span className="rate-value">{formatEUR(precioProyecto)}</span>
            </div>
          </div>

          <div className="proposal-group">
            <label>Propuesta Sugerida</label>
            <textarea 
              placeholder="Basado en los datos ingresados, esta será tu propuesta recomendada..."
              value={propuestaTexto}
              readOnly
              rows={5}
            ></textarea>
          </div>

          <button 
            className="copy-btn" 
            disabled={!propuestaTexto}
            onClick={() => {
              navigator.clipboard.writeText(propuestaTexto).then(() => {
                alert("¡Presupuesto copiado al portapapeles!");
              }).catch(err => {
                console.error("Error al copiar text: ", err);
                alert("Hubo un error al intentar copiar el texto.");
              });
            }}
          >
            Copiar Propuesta
          </button>
        </section>
      </div>
    </div>
  );
}

export default App;
