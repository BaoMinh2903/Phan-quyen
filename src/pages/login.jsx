import React from 'react';
import LoginLayout from '../components/login/LoginLayout';
import LoginForm from '../components/login/LoginForm';

const LoginPage = (props) => {
    const { onLoggedIn } = props;

    return (
        <LoginLayout>
            <LoginForm onLoggedIn={onLoggedIn} />
        </LoginLayout>
    );
};

export default LoginPage;