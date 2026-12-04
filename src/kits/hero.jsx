import './hero.css';
import { Button } from '@heroui/react/button';
import { Chip } from '@heroui/react/chip';
export const Action = ({primary, onClick, disabled, ...props}) => <Button variant={primary ? 'primary' : 'outline'} onPress={onClick} isDisabled={disabled} {...props}/>;
export const Label = ({tone, children}) => <Chip size="sm" variant="soft" color={{red:'danger',green:'success',blue:'accent',gray:'default'}[tone]}><Chip.Label>{children}</Chip.Label></Chip>;
