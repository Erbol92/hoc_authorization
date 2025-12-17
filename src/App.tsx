import { useState } from 'react';
import './App.css'
import { AdminPanel } from './components/AdminPanel'
import { withAuthorization } from './Hoc/withAuthorization';
import { SwitchButton } from './components/SwitchButton';

function App() {
  const [role, setRole] = useState('user');

  const currentUser = { roles: [role] };

  const AdminPanelWithAuth = withAuthorization({
      Component: AdminPanel,
      allowedRoles: ['admin'],
      currentUser: currentUser
  });

  const AdminPanelUserlessWithAuth = withAuthorization({
      Component: AdminPanel,
      allowedRoles: ['admin'],
  });

  const onClickHandle = () => {
    setRole(prevRole => {
            if (prevRole === 'admin') return 'user';
            if (prevRole === 'user') return 'guest';
            return 'admin';
        });
  }
  return (
    <>
      <SwitchButton onClickHandle={onClickHandle} role={role}/>
      <AdminPanelWithAuth currentUser={currentUser}/>
      <hr />
      <AdminPanelUserlessWithAuth/>
    </>
  )
}

export default App
