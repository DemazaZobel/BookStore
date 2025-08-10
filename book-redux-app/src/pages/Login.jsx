import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Input, Button, Alert } from 'antd';
import { useLogin } from '../features/auth/useAuth';
import { loginStart, loginSuccess, loginFailure } from '../features/auth/authSlice';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const loginMutation = useLogin();

  const onFinish = (values) => {
    dispatch(loginStart());
    loginMutation.mutate(values, {
      onSuccess: (data) => {
        localStorage.setItem('token', data.token);
        dispatch(loginSuccess(data));
        navigate('/');
      },
      onError: (error) => {
        dispatch(loginFailure(error.message || 'Login failed'));
      },
    });
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto', marginTop: 50 }}>
      <h2>Login</h2>
      {loginMutation.isError && (
        <Alert message={loginMutation.error.message || 'Login failed'} type="error" />
      )}
      <Form name="login" onFinish={onFinish} layout="vertical">
        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Please input your email!' },
            { type: 'email', message: 'Invalid email address' },
          ]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          name="password"
          label="Password"
          rules={[{ required: true, message: 'Please input your password!' }]}
        >
          <Input.Password />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loginMutation.isLoading} block>
            Login
          </Button>
        </Form.Item>
      </Form>
      <p>
        Don't have an account? <Link to="/register">Register here</Link>.
      </p>
    </div>
  );
};

export default Login;
