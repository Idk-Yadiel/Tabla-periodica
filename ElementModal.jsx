import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Atom, ExternalLink, RotateCcw, Hand } from 'lucide-react';
import { colorFor } from './elements.js';

function AtomicModel({ element }) {
  const shells = element.shells || [element.number];
  const protons = element.number;
  const neutrons = Math.max(0, Math.round(Number(element.atomic_mass)) - protons);
  const nucleons = Math.min(32, protons + neutrons);
  const [rotation, setRotation] = useState({ x: -18, y: -28 });
  const drag = useRef(null);

  function startDrag(event) {
    if (event.button !== undefined && event.button !== 0) return;
    drag.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function moveDrag(event) {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    const dy = event.clientY - drag.current.y;
    drag.current = { x: event.clientX, y: event.clientY };
    setRotation(current => ({ x: current.x - dy * 0.65, y: current.y + dx * 0.65 }));
  }
  function stopDrag(event) {
    drag.current = null;
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  }

  return <div className="atom-interactive">
    <button className="atom-reset" type="button" onClick={() => setRotation({ x: -18, y: -28 })} aria-label="Restablecer vista del átomo" title="Restablecer vista"><RotateCcw size={14}/></button>
    <div className="atom-stage" role="img" aria-label={`Modelo atómico interactivo de ${element.spanish}. Arrastra para girar. ${protons} protones, aproximadamente ${neutrons} neutrones y ${element.number} electrones.`} onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={stopDrag} onPointerCancel={stopDrag} onLostPointerCapture={()=>{drag.current=null}} onDoubleClick={()=>setRotation({x:-18,y:-28})}>
      <div className="atom-model" style={{transform:`perspective(900px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,'--family':colorFor(element.family)}}>
        <div className="nucleus-cloud">{Array.from({length:nucleons},(_,i)=>{const angle=2*Math.PI*i/nucleons;const radius=12+(i%3)*4;const depth=((i%5)-2)*2;return <i key={i} className={i<protons?'proton':'neutron'} style={{left:`calc(50% + ${Math.cos(angle)*radius}px)`,top:`calc(50% + ${Math.sin(angle)*radius}px)`,transform:`translate(-50%,-50%) translateZ(${depth}px)`}}/>})}<b>{element.symbol}</b></div>
        {shells.map((count,shellIndex)=>{
          const diameter=90+shellIndex*35;
          return <div key={shellIndex} className="electron-shell" style={{'--diameter':`${diameter}px`,'--tilt':`${shellIndex%2===0?64:-58}deg`,'--phase':`${shellIndex*34}deg`}}>
            <div className="shell-line"/>
            {Array.from({length:count},(_,electronIndex)=><i key={electronIndex} className="electron" style={{'--start':`${electronIndex*360/count}deg`,'--period':`${Math.max(3,10-shellIndex)}s`}} title={`Electrón ${electronIndex+1} de la capa ${shellIndex+1}`}/>) }
          </div>;
        })}
      </div>
    </div>
    <div className="atom-instructions"><span><Hand size={13}/> Arrastra para girar · doble clic para centrar</span><span className="particle-key"><i className="proton-key"/>p+ <i className="neutron-key"/>n⁰ <i className="electron-key"/>e−</span></div>
    <div className="particle-counts"><span><i className="proton-key"/> {protons} protones</span><span><i className="neutron-key"/> ~{neutrons} neutrones</span><span><i className="electron-key"/> {element.number} electrones</span></div>
  </div>;
}

export default function ElementModal({element,onClose,onNavigate}) {
 const shells=element?.shells||[];
 const blockNames={s:'s',p:'p',d:'d',f:'f'};
 const phaseNames={Gas:'Gaseoso',Liquid:'Líquido',Solid:'Sólido'};
 return <AnimatePresence>{element&&<motion.div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><motion.section role="dialog" aria-modal="true" aria-labelledby="modal-title" className="element-modal" style={{'--family':colorFor(element.family)}} initial={{opacity:0,y:28,scale:.95,rotateX:5}} animate={{opacity:1,y:0,scale:1,rotateX:0}} exit={{opacity:0,y:18,scale:.97}} transition={{type:'spring',damping:25,stiffness:260}}><header className="modal-head"><span className="eyebrow"><i/> CONOCE ESTE ELEMENTO</span><button className="icon-btn close-btn" onClick={onClose} aria-label="Cerrar ficha"><X size={18}/></button></header><div className="modal-content"><div className="modal-hero"><div className="hero-element"><small>Número atómico {element.number}</small><strong id="modal-title">{element.symbol}</strong><span>{element.spanish}</span><em>Masa atómica: {Number(element.atomic_mass).toPrecision(5)} u</em></div><AtomicModel key={element.number} element={element}/></div><div className="facts-grid">{[['Familia',element.family],['Grupo / período',`${element.group || '—'} / ${element.period}`],['Bloque químico',blockNames[element.block]||'—'],['Estado a temperatura ambiente',phaseNames[element.phase]||element.phase||'—'],['Electronegatividad',element.electronegativity_pauling??'—'],['Densidad',element.density_g_cm3?`${element.density_g_cm3} g/cm³`:'—'],['Punto de fusión',element.melt?`${(element.melt-273.15).toFixed(1)} °C`:'—'],['Punto de ebullición',element.boil?`${(element.boil-273.15).toFixed(1)} °C`:'—']].map(([k,v])=><div className="fact" key={k}><small>{k}</small><b>{v}</b></div>)}</div><div className="electron-row"><span><Atom size={15}/> Configuración electrónica</span><code>{element.electron_configuration_semantic||element.electron_configuration||'No disponible'}</code><small>Electrones por capa: {shells.join(' · ')}. En el modelo, arrastra para girar el átomo. El número de neutrones es aproximado.</small></div><div className="summary-box"><span className="eyebrow">¿QUÉ ES ESTE ELEMENTO?</span><p>{element.summaryEs||element.summary}</p><span className="discover">Descubrimiento: {element.discovered}</span></div></div><footer className="modal-foot"><button onClick={()=>onNavigate(-1)}><ChevronLeft size={16}/> Anterior</button><a href={element.source} target="_blank" rel="noreferrer">Ver fuente <ExternalLink size={13}/></a><button onClick={()=>onNavigate(1)}>Siguiente <ChevronRight size={16}/></button></footer></motion.section></motion.div>}</AnimatePresence>;
}
