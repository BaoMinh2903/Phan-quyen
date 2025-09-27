import { useState, useEffect } from "react";
import AdminTable from "../components/admin/admin.table";
import { fetchAllUserAPI } from "../service/api.service";
import { notification } from 'antd';

const AdminPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fetch users khi component mount
    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        try {
            setLoading(true);
            const response = await fetchAllUserAPI();
            if (response && response.data) {
                setUsers(response.data);
            }
        } catch (error) {
            console.error("Error fetching users:", error);
            notification.error({
                message: "Lỗi",
                description: "Không thể tải danh sách người dùng",
                duration: 3
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <AdminTable 
                dataUser={users} 
                loading={loading}
                onReload={loadUsers}
            />
        </div>
    );
};

export default AdminPage;