import React from 'react';
import { Card } from 'antd';

const LoginLayout = ({ children }) => {
    return (
        <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '100vh',
            padding: '20px'
        }}>
            <Card
                title="Đăng nhập"
                style={{
                    width: 400,
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                }}
            >
                {children}
            </Card>
        </div>
    );
};

export default LoginLayout;
