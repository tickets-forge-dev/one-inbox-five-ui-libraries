import Button from 'antd/es/button';
import Tag from 'antd/es/tag';
export const Action = ({primary, ...props}) => <Button type={primary ? 'primary' : 'default'} {...props}/>;
export const Label = ({tone, children}) => <Tag color={{red:'error',green:'success',blue:'processing',gray:'default'}[tone]}>{children}</Tag>;
