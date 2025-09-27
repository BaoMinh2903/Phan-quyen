import { Form, Input, Button, Card } from "antd";
import { loginAPI } from "../service/api.service";
import { notification } from 'antd';

const LoginPage = (props) => {
    const { onLoggedIn } = props
    const [form] = Form.useForm();

    const handleSubmit = async (values) => {
        try {
            const res = await loginAPI(values.email, values.password);
            
            // Kiểm tra response có thành công không
            if (res.data && res.data.message) {
                console.log(">>check login:", res)
                console.log(">>check userId:", res.data.userId) // check userID
                console.log(">>check userRole:", res.data.userRole) // checkRole

                // Kiểm tra userRole có phải là ADMIN không
                if (res.data.userRole === "ADMIN") {
                    // Thông báo đăng nhập thành công
                    notification.success({
                        message: "Đăng nhập thành công!",
                        // description: `Chào mừng Admin ${res.data.userId} quay trở lại hệ thống.`,
                        duration: 3
                    });
                    
                    const userId = res?.data?.userId
                    const userRole = res?.data?.userRole
                    const token = res?.data?.token || res?.data?.accessToken // Thêm token
                    
                    if (userId && userRole) {
                        localStorage.setItem('userId', userId);
                        localStorage.setItem('userRole', userRole);
                        // Thêm token vào localStorage
                        if (token) {
                            localStorage.setItem('token', token);
                        }
                    }
                    onLoggedIn(userId)
                } else {
                    // Nếu không phải ADMIN, hiển thị thông báo không có quyền
                    notification.error({
                        message: "Không có quyền truy cập",
                        description: "Tài khoản của bạn không có quyền truy cập vào hệ thống quản trị. Chỉ Admin mới có thể đăng nhập.",
                        duration: 5
                    });
                }
            } else {
                // Trường hợp sai tài khoản hoặc mật khẩu
                notification.error({
                    message: "Đăng nhập thất bại",
                    description: "Tài khoản hoặc mật khẩu không chính xác. Vui lòng kiểm tra lại thông tin đăng nhập.",
                    duration: 4
                });
            }
        } catch (error) {
            console.error("Login error:", error);
            
            // Xử lý các loại lỗi khác nhau
            if (error.response) {
                // Lỗi từ server (4xx, 5xx)
                const status = error.response.status;
                if (status === 401) {
                    notification.error({
                        message: "Thông tin đăng nhập không chính xác",
                        description: "Email hoặc mật khẩu bạn nhập không đúng. Vui lòng thử lại.",
                        duration: 4
                    });
                } else if (status === 403) {
                    notification.error({
                        message: "Không có quyền truy cập",
                        description: "Tài khoản của bạn không được phép truy cập vào hệ thống này.",
                        duration: 4
                    });
                } else {
                    notification.error({
                        message: "Lỗi server",
                        description: `Đã xảy ra lỗi từ phía server (${status}). Vui lòng thử lại sau.`,
                        duration: 4
                    });
                }
            } else if (error.request) {
                // Lỗi network
                notification.error({
                    message: "Lỗi kết nối",
                    description: "Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng và thử lại.",
                    duration: 4
                });
            } else {
                // Lỗi khác
                notification.error({
                    message: "Đăng nhập thất bại",
                    description: "Đã xảy ra lỗi không xác định. Vui lòng thử lại.",
                    duration: 4
                });
            }
        }
    };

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
                <Form
                    form={form}
                    onFinish={handleSubmit}
                    layout="vertical"
                >
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: 'Vui lòng nhập email!' },
                            { type: 'email', message: 'Email không hợp lệ!' }
                        ]}
                    >
                        <Input placeholder="you@example.com" />
                    </Form.Item>

                    <Form.Item
                        label="Mật khẩu"
                        name="password"
                        rules={[
                            { required: true, message: 'Vui lòng nhập mật khẩu!' }
                        ]}
                    >
                        <Input.Password placeholder="••••••••" />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            Đăng nhập
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
};

export default LoginPage;