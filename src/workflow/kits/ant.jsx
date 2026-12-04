import Input from 'antd/es/input';
import Select from 'antd/es/select';
import Checkbox from 'antd/es/checkbox';
import DatePicker from 'antd/es/date-picker';
import Table from 'antd/es/table';
import ConfigProvider from 'antd/es/config-provider';
import Modal from 'antd/es/modal';
import Alert from 'antd/es/alert';
import Card from 'antd/es/card';
import dayjs from 'dayjs';
import { DAYS } from '../model';
import Pagination from 'antd/es/pagination';
export const Pager = ({ page, total, go }) => (
  <Pagination
    size="small"
    total={total}
    pageSize={4}
    current={page + 1}
    showSizeChanger={false}
    onChange={(n) => go(n - 1)}
  />
);
export { Input };
export const Provider = ({ brand, children }) => (
  <ConfigProvider
    theme={{
      token: {
        motion: !matchMedia('(prefers-reduced-motion: reduce)').matches,
        ...(brand ? { colorPrimary: '#00765f' } : {}),
      },
    }}
  >
    {children}
  </ConfigProvider>
);
export const Panel = ({ children }) => (
  <Card styles={{ body: { padding: 0 } }}>{children}</Card>
);
export const Choice = ({ label, value, options, onChange }) => (
  <Select
    aria-label={label}
    value={value}
    options={options.map((s) => ({ value: s, label: s }))}
    onChange={onChange}
  />
);
export const Seat = ({ name, checked, disabled, onChange }) => (
  <Checkbox
    aria-label={name}
    checked={checked}
    disabled={disabled}
    onChange={(e) => onChange(e.target.checked)}
  >
    {name}
  </Checkbox>
);
export const DateControl = ({ value, onChange }) => (
  <DatePicker
    aria-label="New date"
    value={dayjs(value)}
    minDate={dayjs(DAYS.at(0))}
    maxDate={dayjs(DAYS.at(-1))}
    allowClear={false}
    format="ddd DD MMM"
    inputReadOnly
    onChange={(d) => d && onChange(d.format('YYYY-MM-DD'))}
  />
);
export const Grid = ({ cols, rows, selected }) => (
  <Table
    size="small"
    rowKey="id"
    pagination={false}
    dataSource={rows}
    columns={cols.map((c) => ({
      key: c.key,
      title: c.title,
      render: (_, r) => c.cell(r),
    }))}
    onRow={(r) => ({
      'data-record': r.id,
      className: r.id === selected ? 'ant-table-row-selected' : '',
    })}
  />
);
export const Notice = ({ success, children }) => (
  <Alert
    role={success ? 'status' : 'alert'}
    type={success ? 'success' : 'error'}
    title={children}
    showIcon
  />
);
export const Confirm = ({ open, close, title, description, actions }) => (
  <Modal
    open={open}
    onCancel={close}
    title={title}
    footer={actions}
    closable={false}
    centered
  >
    {description}
  </Modal>
);
