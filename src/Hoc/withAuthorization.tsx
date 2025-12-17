import { AccessDenied } from "../components/AccessDenied";

type CurrentUser = {
    roles: string[];
}

type withAuthorizationProps = {
    Component : React.ComponentType;
    allowedRoles: string[];
    currentUser?: CurrentUser | null;
}

export function withAuthorization<P extends withAuthorizationProps> ({ Component, allowedRoles, currentUser }:withAuthorizationProps) {
    const Wrapped: React.FC<Omit<P, 'allowedRoles' | 'currentUser'>> = (props) => {
        
        // const {currentUser} = props
        if (!currentUser) {
            return <AccessDenied reason="auth" />
        }
        const userHasAccess = currentUser.roles.some(role => allowedRoles.includes(role));

        if (!userHasAccess) {
            return <AccessDenied reason="role" />;
        }
        return <Component {...(props as P)} />;
    } 

    Wrapped.displayName = `withAuthorization(${Wrapped.displayName || Wrapped.name || 'Component'})`;
    return Wrapped;
}