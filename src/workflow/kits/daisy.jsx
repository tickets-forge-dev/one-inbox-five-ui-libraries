import { useEffect, useRef } from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { NativeDate, plainTable } from '../parts';
export const Pager = ({ page, pages, go }) => (
  <nav className="join" aria-label="Pagination">
    <button
      className="btn btn-sm join-item"
      disabled={!page}
      aria-label="Previous"
      onClick={() => go(page - 1)}
    >
      ‹
    </button>
    {Array.from({ length: pages }, (_, n) => (
      <button
        key={n}
        className={`btn btn-sm join-item ${page === n ? 'btn-active' : ''}`}
        aria-current={page === n ? 'page' : undefined}
        onClick={() => go(n)}
      >
        {n + 1}
      </button>
    ))}
    <button
      className="btn btn-sm join-item"
      disabled={page + 1 >= pages}
      aria-label="Next"
      onClick={() => go(page + 1)}
    >
      ›
    </button>
  </nav>
);
export const Input = (props) => <input className="input" {...props} />;
export const DateControl = (props) => <NativeDate Input={Input} {...props} />;
export const Choice = ({ label, value, options, onChange }) => (
  <select
    aria-label={label}
    className="select"
    value={value}
    onChange={(e) => onChange(e.target.value)}
  >
    {options.map((s) => (
      <option key={s}>{s}</option>
    ))}
  </select>
);
export const Seat = ({ name, checked, disabled, onChange }) => (
  <label className="seat-choice">
    <input
      className="checkbox checkbox-primary"
      aria-label={name}
      type="checkbox"
      checked={checked}
      disabled={disabled}
      onChange={(e) => onChange(e.target.checked)}
    />
    {name}
  </label>
);
export const Grid = plainTable({
  Root: (props) => <table className="table" {...props} />,
});
export const Panel = ({ children }) => (
  <div className="card border border-base-300 bg-base-100">{children}</div>
);
export const Notice = ({ success, children }) => (
  <div
    role={success ? 'status' : 'alert'}
    className={`alert alert-soft ${success ? 'alert-success' : 'alert-error'}`}
  >
    {success ? <CheckCircle2 size={18} /> : <AlertTriangle size={18} />}
    <span>{children}</span>
  </div>
);
export function Confirm({ open, close, title, description, actions }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (open && !el.open) el.showModal();
    else if (!open && el.open) el.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby="dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <div className="modal-box">
        <h2 id="dialog-title">{title}</h2>
        <p>{description}</p>
        <div className="modal-action">{actions}</div>
      </div>
    </dialog>
  );
}
