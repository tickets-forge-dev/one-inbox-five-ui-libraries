import { DAYS } from './model';
export const NativeDate = ({ Input, value, onChange }) => (
  <Input
    type="date"
    aria-label="New date"
    min={DAYS.at(0)}
    max={DAYS.at(-1)}
    value={value}
    onChange={(e) => onChange(e.target.value)}
  />
);
export function plainTable(parts) {
  const {
    Root = 'table',
    Header = 'thead',
    Body = 'tbody',
    Row = 'tr',
    Head = 'th',
    Cell = 'td',
  } = parts;
  return function Grid({ cols, rows, selected }) {
    return (
      <Root aria-label="Booking register">
        <Header>
          <Row>
            {cols.map((c) => (
              <Head key={c.key}>{c.title}</Head>
            ))}
          </Row>
        </Header>
        <Body>
          {rows.map((r) => (
            <Row
              key={r.id}
              data-record={r.id}
              data-state={r.id === selected ? 'selected' : undefined}
            >
              {cols.map((c) => (
                <Cell key={c.key}>{c.cell(r)}</Cell>
              ))}
            </Row>
          ))}
        </Body>
      </Root>
    );
  };
}
export const BarePanel = ({ children }) => (
  <section className="bare-panel">{children}</section>
);
export const NoProvider = ({ children }) => children;
