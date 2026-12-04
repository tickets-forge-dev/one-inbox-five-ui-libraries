import { Input } from '@heroui/react/input';
import { Select } from '@heroui/react/select';
import { ListBox } from '@heroui/react/list-box';
import { Checkbox } from '@heroui/react/checkbox';
import { Table } from '@heroui/react/table';
import { Modal } from '@heroui/react/modal';
import { Card } from '@heroui/react/card';
import { Alert } from '@heroui/react/alert';
import { Calendar } from '@heroui/react/calendar';
import { Popover } from '@heroui/react/popover';
import { Button } from '@heroui/react/button';
import { parseDate } from '@internationalized/date';
import { useState } from 'react';
import { DAYS, pretty } from '../model';
import { Pagination as P } from '@heroui/react/pagination';
export const Pager = ({ page, pages, go }) => (
  <P>
    <P.Content>
      <P.Item>
        <P.Previous
          aria-label="Previous"
          isDisabled={!page}
          onPress={() => go(page - 1)}
        >
          <P.PreviousIcon />
        </P.Previous>
      </P.Item>
      {Array.from({ length: pages }, (_, n) => (
        <P.Item key={n}>
          <P.Link
            aria-label={`Page ${n + 1}`}
            isActive={page === n}
            onPress={() => go(n)}
          >
            {n + 1}
          </P.Link>
        </P.Item>
      ))}
      <P.Item>
        <P.Next
          aria-label="Next"
          isDisabled={page + 1 >= pages}
          onPress={() => go(page + 1)}
        >
          <P.NextIcon />
        </P.Next>
      </P.Item>
    </P.Content>
  </P>
);
export { Input, Card as Panel };
export const Choice = ({ label, value, options, onChange }) => (
  <Select
    aria-label={label}
    value={value}
    onChange={(v) => typeof v === 'string' && onChange(v)}
  >
    <Select.Trigger aria-label={label}>
      <Select.Value />
      <Select.Indicator />
    </Select.Trigger>
    <Select.Popover>
      <ListBox aria-label={label}>
        {options.map((s) => (
          <ListBox.Item id={s} key={s} textValue={s}>
            {s}
            <ListBox.ItemIndicator />
          </ListBox.Item>
        ))}
      </ListBox>
    </Select.Popover>
  </Select>
);
export const Seat = ({ name, checked, disabled, onChange }) => (
  <Checkbox
    aria-label={name}
    isSelected={checked}
    isDisabled={disabled}
    onChange={onChange}
  >
    <Checkbox.Content>
      <Checkbox.Control>
        <Checkbox.Indicator />
      </Checkbox.Control>
      {name}
    </Checkbox.Content>
  </Checkbox>
);
export function DateControl({ value, onChange }) {
  const [open, set] = useState(false);
  return (
    <Popover isOpen={open} onOpenChange={set}>
      <Button aria-label="New date" variant="outline">
        {pretty(value)}
      </Button>
      <Popover.Content>
        <Popover.Dialog>
          <Calendar
            aria-label="New date"
            value={parseDate(value)}
            minValue={parseDate(DAYS.at(0))}
            maxValue={parseDate(DAYS.at(-1))}
            onChange={(d) => {
              onChange(d.toString());
              set(false);
            }}
          >
            <Calendar.Header>
              <Calendar.Heading />
            </Calendar.Header>
            <Calendar.Grid>
              <Calendar.GridHeader>
                {(d) => <Calendar.HeaderCell>{d}</Calendar.HeaderCell>}
              </Calendar.GridHeader>
              <Calendar.GridBody>
                {(d) => <Calendar.Cell date={d} />}
              </Calendar.GridBody>
            </Calendar.Grid>
          </Calendar>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}
export const Grid = ({ cols, rows, selected, onSelect }) => (
  <Table>
    <Table.ScrollContainer>
      <Table.Content
        aria-label="Booking register"
        selectionMode="single"
        selectedKeys={[selected]}
        onSelectionChange={(keys) => {
          if (keys !== 'all') {
            const id = Array.from(keys).at(0);
            if (id != null) onSelect(Number(id));
          }
        }}
      >
        <Table.Header>
          {cols.map((c, i) => (
            <Table.Column key={c.key} id={c.key} isRowHeader={i === 0}>
              {c.title}
            </Table.Column>
          ))}
        </Table.Header>
        <Table.Body>
          {rows.map((r) => (
            <Table.Row
              key={r.id}
              id={r.id}
              data-record={r.id}
              textValue={r.name}
            >
              {cols.map((c) => (
                <Table.Cell key={c.key}>{c.cell(r)}</Table.Cell>
              ))}
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Content>
    </Table.ScrollContainer>
  </Table>
);
export const Notice = ({ success, children }) => (
  <Alert
    role={success ? 'status' : 'alert'}
    status={success ? 'success' : 'danger'}
  >
    <Alert.Indicator />
    <Alert.Content>
      <Alert.Title>{children}</Alert.Title>
    </Alert.Content>
  </Alert>
);
export const Confirm = ({ open, close, title, description, actions }) => (
  <Modal.Backdrop isOpen={open} onOpenChange={(v) => !v && close()}>
    <Modal.Container>
      <Modal.Dialog aria-label={title}>
        <Modal.Header>
          <Modal.Heading>{title}</Modal.Heading>
        </Modal.Header>
        <Modal.Body>{description}</Modal.Body>
        <Modal.Footer>{actions}</Modal.Footer>
      </Modal.Dialog>
    </Modal.Container>
  </Modal.Backdrop>
);
