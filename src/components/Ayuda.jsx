import { useState } from 'react';
import { useApp } from '../ctx.js';
import { LOCALES } from '../data.js';
import { Sheet, Icono } from './ui.jsx';

// Distancia aproximada en metros entre dos puntos (suficiente para ordenar locales cercanos).
function metros(a, b) {
  const dx = (a.lon - b.lon) * 111320 * Math.cos((a.lat * Math.PI) / 180);
  const dy = (a.lat - b.lat) * 110540;
  return Math.round(Math.hypot(dx, dy));
}

// «Ayuda»: emergencias, 016, compartir ubicación y locales Punto Violeta.
export default function Ayuda({ cerrar }) {
  const { s, estados, abrirLocal } = useApp();
  const [pos, setPos] = useState(null);
  const [aviso, setAviso] = useState('');

  function compartirUbicacion() {
    if (!navigator.geolocation) { setAviso('Tu navegador no permite usar la ubicación.'); return; }
    setAviso('Buscando dónde estás…');
    navigator.geolocation.getCurrentPosition(
      async (p) => {
        const aqui = { lat: p.coords.latitude, lon: p.coords.longitude };
        setPos(aqui);
        const url = `https://maps.google.com/?q=${aqui.lat.toFixed(5)},${aqui.lon.toFixed(5)}`;
        const texto = `Estoy aquí ahora mismo: ${url}`;
        try {
          if (navigator.share) { await navigator.share({ title: 'Mi ubicación', text: texto }); setAviso('Ubicación lista para enviar.'); }
          else { window.open(`https://wa.me/?text=${encodeURIComponent(texto)}`, '_blank', 'noopener'); setAviso('Se ha abierto WhatsApp para enviarla.'); }
        } catch { setAviso(''); }
      },
      () => setAviso('No hemos podido saber dónde estás. Revisa el permiso de ubicación.'),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  const violeta = LOCALES.filter((l) => l.adherido && !estados[l.id]?.cerrado)
    .map((l) => ({ l, d: pos ? metros(pos, l) : null }))
    .sort((a, b) => (a.d ?? 0) - (b.d ?? 0) || a.l.nombre.localeCompare(b.l.nombre))
    .slice(0, 4);

  return (
    <Sheet cerrar={cerrar} alto className="ayuda">
      <div className="sheet-cab">
        <h2><Icono n="escudo" size={24} /> Ayuda</h2>
        <button className="btn-icono" onClick={cerrar} aria-label="Cerrar"><Icono n="cerrar" /></button>
      </div>
      <p className="sub">Si tú o alguien de tu grupo necesita ayuda, está a un toque.</p>

      <a className="btn btn-grande ayuda-112" href="tel:112">
        <Icono n="telefono" size={22} /> Llamar al 112 · Emergencias
      </a>
      <a className="ayuda-fila" href="tel:016">
        <strong>016</strong>
        <span>Violencia machista<small>Gratis y 24 horas. No aparece en la factura.</small></span>
        <Icono n="telefono" size={20} />
      </a>
      <button className="ayuda-fila" onClick={compartirUbicacion}>
        <strong><Icono n="pin" size={22} /></strong>
        <span>Compartir mi ubicación<small>Envía a un amigo dónde estás ahora mismo.</small></span>
        <Icono n="compartir" size={20} />
      </button>
      {aviso && <p className="sub" role="status">{aviso}</p>}

      <div className="bloque">
        <h3 className="ayuda-violeta-tit"><i className="rombo-violeta" /> Puntos Violeta {pos ? 'cerca de ti' : 'abiertos ahora'}</h3>
        <p className="sub">Locales TONITE con personal formado para ayudarte. Entra y pide ayuda en la barra.</p>
        {violeta.length ? violeta.map(({ l, d }) => (
          <button key={l.id} className="ayuda-fila ayuda-local" onClick={() => { cerrar(); abrirLocal(l.id); }}>
            <span>{l.nombre}<small>{l.zona}{d != null ? ` · a ${d < 1000 ? `${d} m` : `${(d / 1000).toFixed(1)} km`}` : ''}</small></span>
            <Icono n="ruta" size={18} />
          </button>
        )) : <p className="sub">Ahora mismo no hay ninguno abierto. Si es urgente, llama al 112.</p>}
        {s.demo.activo && <p className="ayuda-demo">DEMO · locales de ejemplo</p>}
      </div>
    </Sheet>
  );
}
