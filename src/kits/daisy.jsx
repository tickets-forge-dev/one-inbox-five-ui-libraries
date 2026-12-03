import './daisy.css';
document.documentElement.dataset.theme = 'light';
export const Action = ({primary, ...props}) => <button className={`btn btn-sm ${primary ? 'btn-primary' : 'btn-outline'}`} {...props}/>;
export const Label = ({tone, children}) => <span className={`badge badge-sm badge-soft ${{red:'badge-error',green:'badge-success',blue:'badge-info',gray:'badge-neutral'}[tone]}`}>{children}</span>;
