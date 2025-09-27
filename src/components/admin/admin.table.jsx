import { Table, Button, Space, Popconfirm, Modal, Form, Input, notification } from "antd";
import { DeleteOutlined, EditOutlined, PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { useState } from "react";
import { createUserAPI, updateUserAPI, deleteUserAPI } from "../../service/api.service";

const AdminTable = (props) => {
    const { dataUser, loading, onReload } = props;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [form] = Form.useForm();
    const [actionLoading, setActionLoading] = useState(false);

    const columns = [
        {
            title: 'ID',
            dataIndex: 'id',
            key: 'id',
            width: 80,
        },
        {
            title: 'Họ và tên',
            dataIndex: 'fullName',
            key: 'fullName',
        },
        {
            title: 'Email',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'Địa chỉ',
            dataIndex: 'address',
            key: 'address',
        },
        {
            title: 'Số điện thoại',
            dataIndex: 'phone',
            key: 'phone',
        },
        {
            title: 'Thao tác',
            key: 'action',
            fixed: 'right',
            width: 150,
            render: (_, record) => (
                <Space size="small">
                    <Button
                        type="primary"
                        icon={<EditOutlined />}
                        size="small"
                        onClick={() => handleEdit(record)}
                    >
                        Sửa
                    </Button>
                    <Popconfirm
                        title="Xóa người dùng"
                        description="Bạn có chắc chắn muốn xóa người dùng này không?"
                        onConfirm={() => handleDelete(record.id)}
                        okText="Xóa"
                        cancelText="Hủy"
                        okButtonProps={{ danger: true }}
                    >
                        <Button
                            type="primary"
                            danger
                            icon={<DeleteOutlined />}
                            size="small"
                        >
                            Xóa
                        </Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    const handleAdd = () => {
        setEditingUser(null);
        form.resetFields();
        setIsModalOpen(true);
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        form.setFieldsValue({
            id: user.id,
            fullName: user.fullName,
            email: user.email,
            address: user.address,
            phone: user.phone,
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (userId) => {
        try {
            setActionLoading(true);
            const response = await deleteUserAPI(userId);
            
            notification.success({
                message: "Thành công",
                description: "Đã xóa người dùng thành công",
                duration: 3
            });
            
            // Reload data
            onReload && onReload();
        } catch (error) {
            console.error("Delete error:", error);
            notification.error({
                message: "Lỗi",
                description: "Không thể xóa người dùng. Vui lòng thử lại.",
                duration: 3
            });
        } finally {
            setActionLoading(false);
        }
    };

    const handleModalOk = async () => {
        try {
            const values = await form.validateFields();
            setActionLoading(true);

            if (editingUser) {
                // Update user
                await updateUserAPI(
                    editingUser.id,
                    values.fullName,
                    values.email,
                    values.address,
                    values.phone
                );
                notification.success({
                    message: "Thành công",
                    description: "Đã cập nhật người dùng thành công",
                    duration: 3
                });
            } else {
                // Create user
                await createUserAPI(
                    values.id,
                    values.fullName,
                    values.email,
                    values.address,
                    values.phone
                );
                notification.success({
                    message: "Thành công",
                    description: "Đã thêm người dùng thành công",
                    duration: 3
                });
            }

            setIsModalOpen(false);
            form.resetFields();
            setEditingUser(null);
            
            // Reload data
            onReload && onReload();
        } catch (error) {
            console.error("Save error:", error);
            notification.error({
                message: "Lỗi",
                description: editingUser 
                    ? "Không thể cập nhật người dùng. Vui lòng thử lại."
                    : "Không thể thêm người dùng. Vui lòng thử lại.",
                duration: 3
            });
        } finally {
            setActionLoading(false);
        }
    };

    const handleModalCancel = () => {
        setIsModalOpen(false);
        form.resetFields();
        setEditingUser(null);
    };

    return (
        <>
            <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'space-between' }}>
                <h2>Quản lý người dùng</h2>
                <Space>
                    <Button
                        icon={<ReloadOutlined />}
                        onClick={onReload}
                        loading={loading}
                    >
                        Làm mới
                    </Button>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={handleAdd}
                    >
                        Thêm người dùng
                    </Button>
                </Space>
            </div>

            <Table
                columns={columns}
                dataSource={dataUser}
                rowKey="id"
                loading={loading}
                pagination={{
                    pageSize: 10,
                    showSizeChanger: true,
                    showQuickJumper: true,
                    showTotal: (total, range) => 
                        `${range[0]}-${range[1]} của ${total} người dùng`,
                }}
                scroll={{ x: 800 }}
            />

            <Modal
                title={editingUser ? "Chỉnh sửa người dùng" : "Thêm người dùng mới"}
                open={isModalOpen}
                onOk={handleModalOk}
                onCancel={handleModalCancel}
                confirmLoading={actionLoading}
                width={600}
                okText={editingUser ? "Cập nhật" : "Thêm"}
                cancelText="Hủy"
            >
                <Form
                    form={form}
                    layout="vertical"
                    style={{ marginTop: 20 }}
                >
                    {!editingUser && (
                        <Form.Item
                            label="ID"
                            name="id"
                            rules={[
                                { required: true, message: 'Vui lòng nhập ID!' },
                                { pattern: /^[0-9]+$/, message: 'ID phải là số!' }
                            ]}
                        >
                            <Input placeholder="Nhập ID người dùng" />
                        </Form.Item>
                    )}

                    <Form.Item
                        label="Họ và tên"
                        name="fullName"
                        rules={[
                            { required: true, message: 'Vui lòng nhập họ và tên!' },
                            { min: 2, message: 'Họ và tên phải có ít nhất 2 ký tự!' }
                        ]}
                    >
                        <Input placeholder="Nhập họ và tên" />
                    </Form.Item>

                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            { required: true, message: 'Vui lòng nhập email!' },
                            { type: 'email', message: 'Email không hợp lệ!' }
                        ]}
                    >
                        <Input placeholder="Nhập email" />
                    </Form.Item>

                    <Form.Item
                        label="Địa chỉ"
                        name="address"
                        rules={[
                            { required: true, message: 'Vui lòng nhập địa chỉ!' }
                        ]}
                    >
                        <Input.TextArea 
                            placeholder="Nhập địa chỉ" 
                            rows={3}
                        />
                    </Form.Item>

                    <Form.Item
                        label="Số điện thoại"
                        name="phone"
                        rules={[
                            { required: true, message: 'Vui lòng nhập số điện thoại!' },
                            { pattern: /^[0-9]{10,11}$/, message: 'Số điện thoại phải có 10-11 chữ số!' }
                        ]}
                    >
                        <Input placeholder="Nhập số điện thoại" />
                    </Form.Item>
                </Form>
            </Modal>
        </>
    );
};

export default AdminTable;