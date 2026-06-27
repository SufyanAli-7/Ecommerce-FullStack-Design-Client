import { SkinOutlined, UserOutlined} from '@ant-design/icons';
import { Link } from 'react-router-dom';

export const items = [

    { key : '1', label: <Link to='/dashboard'>Dashboard</Link>, icon: <UserOutlined /> },
    { key : '2', label: <Link to='/dashboard/products'>Products</Link>, icon: <SkinOutlined />, allowedRoles: ['admin'] }
]