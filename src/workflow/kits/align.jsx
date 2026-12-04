import * as I from '@/components/ui/input';
import * as S from '@/components/ui/select';
import * as D from '@/components/ui/modal';
import * as T from '@/components/ui/table';
import * as A from '@/components/ui/alert';
import { Root as Checkbox } from '@/components/ui/checkbox';
import { NativeDate, plainTable } from '../parts';
import * as P from '@/components/ui/pagination';
export const Pager = ({ page, pages, go }) => (
  <P.Root role="navigation" aria-label="Pagination">
    <P.NavButton
      disabled={!page}
      aria-label="Previous"
      onClick={() => go(page - 1)}
    >
      ‹
    </P.NavButton>
    {Array.from({ length: pages }, (_, n) => (
      <P.Item
        key={n}
        current={n === page}
        aria-current={n === page ? 'page' : undefined}
        aria-label={`Page ${n + 1}`}
        onClick={() => go(n)}
      >
        {n + 1}
      </P.Item>
    ))}
    <P.NavButton
      disabled={page + 1 >= pages}
      aria-label="Next"
      onClick={() => go(page + 1)}
    >
      ›
    </P.NavButton>
  </P.Root>
);
export { BarePanel as Panel } from '../parts';
export const Input = (props) => (
  <I.Root>
    <I.Wrapper>
      <I.Input {...props} />
    </I.Wrapper>
  </I.Root>
);
export const Grid = plainTable(T);
export const Choice = ({ label, value, options, onChange }) => (
  <S.Root value={value} onValueChange={onChange}>
    <S.Trigger aria-label={label}>
      <S.Value />
    </S.Trigger>
    <S.Content>
      {options.map((s) => (
        <S.Item key={s} value={s}>
          {s}
        </S.Item>
      ))}
    </S.Content>
  </S.Root>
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
export const DateControl = (props) => <NativeDate Input={Input} {...props} />;
export const Notice = ({ success, children }) => (
  <A.Root
    role={success ? 'status' : 'alert'}
    variant="light"
    status={success ? 'success' : 'error'}
  >
    {children}
  </A.Root>
);
export const Confirm = ({
  open,
  close,
  title,
  description,
  actions,
  trigger,
}) => (
  <D.Root open={open} onOpenChange={(v) => !v && close()}>
    <D.Content
      showClose={false}
      onCloseAutoFocus={(e) => {
        e.preventDefault();
        trigger.current?.focus();
      }}
    >
      <D.Header title={title} description={description} />
      <D.Footer>{actions}</D.Footer>
    </D.Content>
  </D.Root>
);
