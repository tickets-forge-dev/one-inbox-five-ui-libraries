import './coss.css';
import { Button } from '@/registry/default/ui/button';
import { Badge } from '@/registry/default/ui/badge';
export const Action = ({primary, ...props}) => <Button variant={primary ? 'default' : 'outline'} {...props}/>;
export const Label = ({tone, children}) => <Badge size="lg" variant={{red:'error', green:'success', blue:'info', gray:'secondary'}[tone]}>{children}</Badge>;
