import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Input } from '@/registry/default/ui/input';
import { Checkbox } from '@/registry/default/ui/checkbox';
import * as T from '@/registry/default/ui/table';
import * as S from '@/registry/default/ui/select';
import * as D from '@/registry/default/ui/dialog';
import {
  Popover,
  PopoverTrigger,
  PopoverPopup,
} from '@/registry/default/ui/popover';
import { Calendar } from '@/registry/default/ui/calendar';
import { Card } from '@/registry/default/ui/card';
import { Alert, AlertTitle } from '@/registry/default/ui/alert';
import { Button } from '@/registry/default/ui/button';
import { plainTable } from '../parts';
import { DAYS, pretty } from '../model';
import * as P from '@/registry/default/ui/pagination';
export const Pager = ({ page, pages, go }) => (
  <P.Pagination>
    <P.PaginationContent>
      <P.PaginationItem>
        <P.PaginationPrevious
          render={<Button variant="ghost" />}
          aria-label="Previous"
          disabled={!page}
          onClick={() => go(page - 1)}
        />
      </P.PaginationItem>
      <P.PaginationItem>
        <P.PaginationNext
          render={<Button variant="ghost" />}
          aria-label="Next"
          disabled={page + 1 >= pages}
          onClick={() => go(page + 1)}
        />
      </P.PaginationItem>
    </P.PaginationContent>
  </P.Pagination>
);
export { Input, Card as Panel };
export const Grid = plainTable({
  Root: T.Table,
  Header: T.TableHeader,
  Body: T.TableBody,
  Row: T.TableRow,
  Head: T.TableHead,
  Cell: T.TableCell,
});
export const Choice = ({ label, value, options, onChange }) => (
  <S.Select
    items={options.map((s) => ({ value: s, label: s }))}
    value={value}
    onValueChange={(v) => v != null && onChange(v)}
  >
    <S.SelectTrigger aria-label={label}>
      <S.SelectValue />
    </S.SelectTrigger>
    <S.SelectPopup>
      {options.map((s) => (
        <S.SelectItem key={s} value={s}>
          {s}
        </S.SelectItem>
      ))}
    </S.SelectPopup>
  </S.Select>
);
export const Seat = ({ name, checked, disabled, onChange }) => (
  <label className="seat-choice">
    <Checkbox
      aria-label={name}
      checked={checked}
      disabled={disabled}
      onCheckedChange={onChange}
    />
    {name}
  </label>
);
const asDate = (s) => new Date(`${s}T12:00:00`);
export function DateControl({ value, onChange }) {
  const [open, set] = useState(false);
  return (
    <Popover open={open} onOpenChange={set}>
      <PopoverTrigger
        render={<Button variant="outline" />}
        aria-label="New date"
      >
        {pretty(value)}
      </PopoverTrigger>
      <PopoverPopup>
        <Calendar
          mode="single"
          selected={asDate(value)}
          defaultMonth={asDate(value)}
          disabled={{ before: asDate(DAYS.at(0)), after: asDate(DAYS.at(-1)) }}
          onSelect={(d) => {
            if (d) {
              onChange(
                `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`,
              );
              set(false);
            }
          }}
        />
      </PopoverPopup>
    </Popover>
  );
}
export const Notice = ({ success, children }) => (
  <Alert
    role={success ? 'status' : 'alert'}
    variant={success ? 'success' : 'error'}
  >
    {success ? <CheckCircle2 /> : <AlertTriangle />}
    <AlertTitle>{children}</AlertTitle>
  </Alert>
);
export const Confirm = ({
  open,
  close,
  title,
  description,
  actions,
  trigger,
}) => (
  <D.Dialog open={open} onOpenChange={(v) => !v && close()}>
    <D.DialogPopup showCloseButton={false} finalFocus={trigger}>
      <D.DialogHeader>
        <D.DialogTitle>{title}</D.DialogTitle>
        <D.DialogDescription>{description}</D.DialogDescription>
      </D.DialogHeader>
      <D.DialogFooter>{actions}</D.DialogFooter>
    </D.DialogPopup>
  </D.Dialog>
);
