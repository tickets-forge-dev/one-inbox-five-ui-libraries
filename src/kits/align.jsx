import './align.css';
import { Root as Button } from '../../vendor/align/components/ui/button';
import * as Badge from '../../vendor/align/components/ui/badge';
export const Action = ({primary, ...props}) => <Button size="small" variant={primary ? 'primary' : 'neutral'} mode={primary ? 'filled' : 'stroke'} {...props}/>;
export const Label = ({tone, children}) => <Badge.Root variant="lighter" size="medium" color={tone}><Badge.Dot/>{children}</Badge.Root>;
