import { useRef, useState } from 'react';
import { Ticket, Clapperboard } from 'lucide-react';
import {
  DAYS,
  TIMES,
  SEATS,
  initial,
  available,
  problem,
  pretty,
} from './model';
import { NoProvider } from './parts';
import './workflow.css';

function Editor({ ui, rows, record, onSave }) {
  const { Action, Label, DateControl, Choice, Seat, Notice, Confirm } = ui;
  const [day, date] = useState('2026-11-14'),
    [time, screen] = useState('21:30'),
    [seats, pick] = useState([]);
  const [tried, attempt] = useState(false),
    [open, dialog] = useState(false);
  const trigger = useRef(null);
  const free = available(rows, record.id, day, time);
  const issue = !DAYS.includes(day)
    ? 'Choose Saturday 14 or Sunday 15 November.'
    : problem(record, free, seats);
  function change(fn, value) {
    fn(value);
    pick([]);
    attempt(false);
  }
  function review() {
    attempt(true);
    if (!issue) dialog(true);
  }
  function save() {
    if (!issue) {
      onSave({ ...record, day, time, seats: [...seats], status: 'Moved' });
    }
    dialog(false);
  }
  const actions = (
    <>
      <Action onClick={() => dialog(false)}>Cancel</Action>
      <Action primary onClick={save}>
        Confirm move
      </Action>
    </>
  );
  return (
    <div className="edit-body">
      <div className="feature">
        <Clapperboard aria-hidden="true" />
        <div>
          <p>Screen 02</p>
          <h2>Lunar Run</h2>
        </div>
        <Label tone="gray">
          {record.seats.length}{' '}
          {record.seats.length === 1 ? 'ticket' : 'tickets'}
        </Label>
      </div>
      <div className="edit-title">
        <h3>Move a booking</h3>
        <p>
          #{record.id} · {record.name}
        </p>
      </div>
      <p className="original">
        Current booking: {pretty(record.day)} at {record.time} ·{' '}
        {record.seats.join(' + ')}
      </p>
      <div className="fields">
        <div>
          <span>New date</span>
          <DateControl value={day} onChange={(v) => change(date, v)} />
        </div>
        <div>
          <span>Screening</span>
          <Choice
            label="Screening"
            value={time}
            options={TIMES}
            onChange={(v) => change(screen, v)}
          />
        </div>
      </div>
      <fieldset className="seat-picker">
        <legend>
          Choose {record.seats.length}{' '}
          {record.seats.length === 1 ? 'seat' : 'seats'}
        </legend>
        <div className="seat-rail">Facing the screen</div>
        <div className="seat-list">
          {SEATS.map((s) => (
            <Seat
              key={s}
              name={s}
              checked={seats.includes(s)}
              disabled={!free.includes(s)}
              onChange={(v) => {
                pick((old) =>
                  v ? [...new Set([...old, s])] : old.filter((x) => x !== s),
                );
              }}
            />
          ))}
        </div>
        <small>
          {free.length} available · {seats.length} selected
        </small>
      </fieldset>
      <div className="feedback">
        {tried && issue && <Notice>{issue}</Notice>}
      </div>
      <div className="review">
        <Action ref={trigger} primary onClick={review}>
          Review change
        </Action>
      </div>
      <Confirm
        open={open}
        close={() => dialog(false)}
        title="Move this booking?"
        description={`#${record.id} · ${record.name} · ${pretty(day)} at ${time} · ${seats.join(' + ')}`}
        actions={actions}
        trigger={trigger}
      />
    </div>
  );
}
export default function Workflow({ kit, kits, ui }) {
  const {
    Action,
    Label,
    Panel,
    Grid,
    Input,
    Choice,
    Pager,
    Provider = NoProvider,
  } = ui;
  const [rows, setRows] = useState(initial),
    [id, setId] = useState(142),
    [q, search] = useState(''),
    [filter, status] = useState('All statuses'),
    [ascending, sort] = useState(false),
    [page, go] = useState(0),
    [brand, theme] = useState(false);
  const [receipt, notify] = useState('');
  const filtered = rows
    .filter(
      (r) =>
        (filter === 'All statuses' || r.status === filter) &&
        `${r.name} #${r.id}`.toLowerCase().includes(q.trim().toLowerCase()),
    )
    .sort((a, b) => (ascending ? a.id - b.id : b.id - a.id));
  const pages = Math.max(1, Math.ceil(filtered.length / 4)),
    current = Math.min(page, pages - 1),
    shown = filtered.slice(current * 4, current * 4 + 4);
  const active = shown.find((r) => r.id === id) ?? shown.at(0);
  const cols = [
    {
      key: 'guest',
      title: (
        <button
          className="sort-control"
          aria-label="Reverse booking order"
          onClick={() => {
            sort(!ascending);
            go(0);
          }}
        >
          Booking {ascending ? '↑' : '↓'}
        </button>
      ),
      cell: (r) => (
        <div>
          <button
            className="guest"
            aria-current={active?.id === r.id ? 'true' : undefined}
            aria-label={`Open booking ${r.id}`}
            onClick={() => setId(r.id)}
          >
            {r.name}
          </button>
          <small>
            #{r.id} · {r.seats.join(' + ')}
            {active?.id === r.id ? ' · Editing' : ''}
          </small>
        </div>
      ),
    },
    {
      key: 'show',
      title: 'Screening',
      cell: (r) => (
        <div>
          {pretty(r.day)}
          <small>{r.time}</small>
        </div>
      ),
    },
    {
      key: 'status',
      title: 'Status',
      cell: (r) => (
        <Label tone={r.status === 'Moved' ? 'green' : 'blue'}>{r.status}</Label>
      ),
    },
  ];
  function setBrand(v) {
    theme(v);
    document.documentElement.toggleAttribute('data-matinee', v);
  }
  return (
    <Provider brand={brand}>
      <main className="work">
        <header className="work-head">
          <div className="wordmark">
            <Ticket aria-hidden="true" /> Matinee
          </div>
          <nav aria-label="Experiments">
            <a href={`?kit=${kit}&view=inbox`}>Inbox</a>
            <strong aria-current="page">Bookings</strong>
          </nav>
          <label>
            Library{' '}
            <select
              aria-label="UI library"
              value={kit}
              onChange={(e) =>
                location.assign(`?kit=${encodeURIComponent(e.target.value)}`)
              }
            >
              {Object.entries(kits).map(([k, n]) => (
                <option key={k} value={k}>
                  {n}
                </option>
              ))}
            </select>
          </label>
        </header>
        <div className="work-title">
          <div>
            <p>Friday, 13 November 2026</p>
            <h1>Booking changes</h1>
          </div>
          <Action aria-pressed={brand} onClick={() => setBrand(!brand)}>
            {brand ? 'Restore library color' : 'Try Matinee green'}
          </Action>
        </div>
        {receipt && (
          <div className="receipt">
            <ui.Notice success>{receipt}</ui.Notice>
          </div>
        )}
        <div className="work-grid">
          <div>
            <Panel>
              <div className="register">
                <h2>Booking register</h2>
                <div className="fields">
                  <div>
                    <span>Find a guest</span>
                    <Input
                      aria-label="Find a guest"
                      value={q}
                      placeholder="Name or booking number"
                      onChange={(e) => {
                        search(e.target.value);
                        go(0);
                      }}
                    />
                  </div>
                  <div>
                    <span>Status</span>
                    <Choice
                      label="Status"
                      value={filter}
                      options={['All statuses', 'Booked', 'Moved']}
                      onChange={(v) => {
                        status(v);
                        go(0);
                      }}
                    />
                  </div>
                </div>
                {shown.length ? (
                  <div className="grid-scroll">
                    <Grid
                      cols={cols}
                      rows={shown}
                      selected={active?.id}
                      onSelect={setId}
                    />
                  </div>
                ) : (
                  <div className="no-matches">
                    <h3>No bookings found</h3>
                    <p>Try a different guest or clear the status filter.</p>
                    <Action
                      onClick={() => {
                        search('');
                        status('All statuses');
                        go(0);
                      }}
                    >
                      Clear filters
                    </Action>
                  </div>
                )}
                <div className="pager">
                  <small>
                    {filtered.length} matches · Page {current + 1} of {pages}
                  </small>
                  <Pager
                    page={current}
                    pages={pages}
                    go={go}
                    total={filtered.length}
                  />
                </div>
              </div>
            </Panel>
          </div>
          {active && (
            <div>
              <Panel>
                <Editor
                  key={active.id}
                  ui={ui}
                  rows={rows}
                  record={active}
                  onSave={(next) => {
                    setRows((old) =>
                      old.map((r) => (r.id === next.id ? next : r)),
                    );
                    notify(
                      `Booking #${next.id} moved to ${pretty(next.day)}, ${next.time}.`,
                    );
                  }}
                />
              </Panel>
            </div>
          )}
        </div>
        <footer className="work-foot">
          {kits[kit]} · Fictional box office data · Changes stay in this tab
        </footer>
      </main>
    </Provider>
  );
}
