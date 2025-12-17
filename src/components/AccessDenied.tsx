interface AccessDeniedProps {
    reason: 'role' | 'auth';
}

export function AccessDenied({ reason }: AccessDeniedProps) {
    let text;

    switch (reason) {
        case 'role':
            text = 'У вас нет прав для просмотра этого раздела.';
            break;
        case 'auth':
            text = 'Пользователь не авторизован';
            break;
        default:
            text = 'Доступ запрещен';
    }
    return <div>{text}</div>;
}
