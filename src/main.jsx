import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Ticket, ScanLine, Inbox as InboxIcon, Flag, Check, UserRound, ArrowUpRight } from 'lucide-react';
// Load only the selected experiment's styles.

const kits = { coss:'coss UI', align:'AlignUI', daisy:'daisyUI', hero:'HeroUI', ant:'Ant Design' };
const params = new URLSearchParams(location.search);
const requested = params.get('kit');
const kit = Object.hasOwn(kits, requested) ? requested : 'coss';
document.documentElement.dataset.kit = kit;
const tickets = [
  {id:142, name:'Nora Ellis', subject:'Two seats, one barcode', time:'18:42', urgent:true, seats:'F08 + F09', film:'Lunar Run', show:'19:30', message:'I booked two seats for Lunar Run tonight, but my confirmation only shows one barcode. Can my friend arrive separately?'},
  {id:141, name:'Eli Park', subject:'Move us to the aisle?', time:'18:35', urgent:false, seats:'C04 + C05', film:'Lunar Run', show:'19:30', message:'We have two seats in row C. Is there an aisle pair available for the same screening?'},
  {id:140, name:'Sam Rivera', subject:'Caption device pickup', time:'18:21', urgent:true, seats:'B11', film:'After Rain', show:'19:00', message:'My screening starts at seven. Is the caption device waiting at the box office or inside the auditorium?'},
  {id:139, name:'June Hall', subject:'Receipt for the matinee', time:'17:58', urgent:false, seats:'A06', film:'After Rain', show:'15:00', message:'Could you send a receipt for my afternoon ticket? I have the booking number but not the email.'},
];
function Booking({ticket:t}) {
  return <div className="booking"><div className="ticket-art" aria-hidden="true"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="34"/><ellipse cx="50" cy="50" rx="47" ry="14" transform="rotate(-37 50 50)"/><circle cx="81" cy="22" r="4" fill="currentColor"/></svg></div><div className="film"><small>Screening</small><strong>{t.film}</strong><span>Screen 02 · {t.show}</span></div><div className="seat"><small>Seat{t.seats.includes('+') ? 's' : ''}</small><strong>{t.seats}</strong><ScanLine size={19} aria-hidden="true"/></div></div>;
}
function Desk({Action, Label}) {
  const [selection, select] = useState(142);
  const [urgentOnly, filter] = useState(false);
  const [assigned, assign] = useState({});
  const [closed, close] = useState({});
  const visible = tickets.filter(t => !urgentOnly || t.urgent);
  const t = visible.find(item => item.id === selection) ?? visible.at(0);
  const isClosed = t && Boolean(closed[t.id]);
  const open = tickets.filter(item => !closed[item.id]);
  return <main><header className="mast"><div className="identity"><span className="mark"><Ticket size={24} aria-hidden="true"/></span>Matinee <span className="division">Box office</span></div><label className="kit-label">UI library <select value={kit} onChange={e => { const url = new URL(location.href); url.searchParams.set('kit',e.target.value); location.assign(url); }}>{Object.entries(kits).map(([id,name]) => <option key={id} value={id}>{name}</option>)}</select></label></header>
    <section className="intro"><div><p className="shift">Friday, 14 November · Evening shift</p><h1>Box office inbox</h1></div><div className="count"><span>{open.length} open</span><b aria-hidden="true">/</b><span>{open.filter(item => item.urgent).length} urgent</span></div></section>
    <div className="desk"><aside aria-label="Ticket queue"><div className="pane-title"><InboxIcon size={18}/> <h2>Ticket queue</h2></div><div className="filters"><Action primary={!urgentOnly} aria-pressed={!urgentOnly} onClick={() => filter(false)}>All tickets</Action><Action primary={urgentOnly} aria-pressed={urgentOnly} onClick={() => filter(true)}>Urgent only</Action></div><div className="rows">{visible.map(item => <button className="row" key={item.id} aria-pressed={item.id === t?.id} onClick={() => select(item.id)}><span className="row-meta">#{item.id} <time>{item.time}</time></span><strong>{item.subject}</strong><span className="row-foot">{item.name}<Label tone={closed[item.id] ? 'green' : item.urgent ? 'red' : 'gray'}>{closed[item.id] ? 'Resolved' : item.urgent ? 'Urgent' : 'Normal'}</Label></span></button>)}</div></aside>
    {t ? <article aria-label="Selected ticket"><div className="meta"><span>Ticket #{t.id}</span><Label tone={isClosed ? 'green' : 'blue'}>{isClosed ? 'Resolved' : 'Open'}</Label>{t.urgent && <Label tone="red">Urgent</Label>}</div><h2 className="subject">{t.subject}</h2><div className="from"><span className="initials" aria-hidden="true">{t.name.split(' ').map(s=>s.charAt(0)).join('')}</span><strong>{t.name}</strong><span>at {t.time}</span></div><p className="message">{t.message}</p><Booking ticket={t}/><div className="decision" data-comparison><div className="owner"><UserRound size={16}/><span>{assigned[t.id] ? 'Maya Chen' : 'Unassigned'}</span></div><div className="actions"><Action onClick={() => assign({...assigned,[t.id]:!assigned[t.id]})}>{assigned[t.id] ? 'Unassign' : 'Assign to Maya'}</Action><Action primary onClick={() => close({...closed,[t.id]:!isClosed})}>{isClosed ? <ArrowUpRight size={15}/> : <Check size={15}/>} {isClosed ? 'Reopen ticket' : 'Resolve ticket'}</Action></div></div><p className="announcement" role="status">{isClosed ? `Ticket ${t.id} resolved.` : assigned[t.id] ? `Ticket ${t.id} assigned to Maya Chen.` : ''}</p></article> : <p>No matching tickets.</p>}</div>
    <footer><span><Flag size={13}/> Fictional box office data</span><a href={`?kit=${kit}`}>Open booking changes</a><span>{kits[kit]} edition</span></footer></main>;
}
const root = createRoot(document.getElementById('root'));
const modules = import.meta.glob('./kits/*.jsx');
const forms = import.meta.glob('./workflow/kits/*.jsx');
async function start() {
  const components = await modules[`./kits/${kit}.jsx`]();
  if (params.get('view') === 'inbox') {
    await import('./screen.css');
    root.render(<Desk {...components}/>);
  } else {
    document.title = 'Matinee · Booking changes';
    const [{default: Workflow}, controls] = await Promise.all([import('./workflow/Workflow.jsx'), forms[`./workflow/kits/${kit}.jsx`]()]);
    root.render(<Workflow kit={kit} kits={kits} ui={{...components,...controls}}/>);
  }
}
start().catch(error => { console.error(error); root.render(<p role="alert">Could not load this library. Reload or check the local server.</p>); });
