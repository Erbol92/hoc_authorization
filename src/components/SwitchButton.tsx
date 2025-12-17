//SwitchButton
type SwitchButtonProps = {
    role: string;
    onClickHandle: () => void;
}

export function SwitchButton({role, onClickHandle}: SwitchButtonProps) {
    const onClick = (e:React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        onClickHandle();
    }
    return (
        <button onClick={onClick}>{role}</button>
    )
}