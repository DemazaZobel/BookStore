import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Menu } from 'antd';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);
  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  // Build items array
  const items = [
    {
      key: 'home',
      label: <Link to="/">Home</Link>,
    },
    ...(isAuthenticated
      ? [
          {
            key: 'profile',
            label: <Link to="/profile">{user?.name || 'Profile'}</Link>,
          },
          ...(user?.role === 'admin'
            ? [
                {
                  key: 'admin',
                  label: <Link to="/admin">Admin Dashboard</Link>,
                },
              ]
            : []),
          {
            key: 'logout',
            label: (
              <Button
                type="link"
                onClick={handleLogout}
                style={{ padding: 0, color: 'white' }}
              >
                Logout
              </Button>
            ),
          },
        ]
      : [
          {
            key: 'login',
            label: <Link to="/login">Login</Link>,
          },
          {
            key: 'register',
            label: <Link to="/register">Register</Link>,
          },
        ]),
  ];

  return <Menu mode="horizontal" theme="dark" selectable={false} items={items} />;
};

export default Navbar;
