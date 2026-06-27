import React, { useEffect, useState, useCallback } from 'react';
import { Table, Button, Space, Popconfirm, Tag, Card, Typography, Spin, Image } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const { Title } = Typography;

const All = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const backendUrl = import.meta.env.VITE_BACKEND_URL || "";

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      axios.defaults.withCredentials = true;
      const res = await axios.get(`${backendUrl}/api/products`);
      if (res.data.success) {
        setProducts(res.data.products);
      }
    } catch (err) {
      console.error("Error fetching products:", err);
      if (window.toastify) {
        window.toastify("Failed to fetch products", "error");
      }
    } finally {
      setLoading(false);
    }
  }, [backendUrl]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async (id) => {
    try {
      axios.defaults.withCredentials = true;
      const res = await axios.delete(`${backendUrl}/api/products/${id}`);
      if (res.data.success) {
        if (window.toastify) {
          window.toastify(res.data.message || "Product deleted successfully", "success");
        }
        setProducts(prev => prev.filter(p => p._id !== id));
      }
    } catch (err) {
      console.error("Error deleting product:", err);
      const errMsg = err.response?.data?.message || "Failed to delete product";
      if (window.toastify) {
        window.toastify(errMsg, "error");
      }
    }
  };

  const columns = [
    {
      title: 'Image',
      dataIndex: 'image',
      key: 'image',
      width: 80,
      render: (text) => (
        <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#DEE2E7] bg-white flex items-center justify-center">
          <Image
            src={text}
            alt="product"
            width={48}
            height={48}
            className="object-contain"
            fallback="https://placehold.co/100x100?text=No+Image"
            preview={true}
          />
        </div>
      )
    },
    {
      title: 'Product Title',
      dataIndex: 'title',
      key: 'title',
      render: (text) => <span className="font-semibold text-[#1C1C1C]">{text}</span>
    },
    {
      title: 'Brand',
      dataIndex: 'brand',
      key: 'brand',
      render: (text) => <span className="text-[#505050] font-medium">{text}</span>
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (text) => text ? <Tag className="px-2.5 py-0.5 rounded-full capitalize font-semibold border-none bg-[#E5F1FF] text-[#0D6EFD]">{text}</Tag> : '-'
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price, record) => (
        <div className="flex flex-col">
          <span className="font-bold text-[#1C1C1C]">${Number(price).toFixed(2)}</span>
          {record.oldPrice && (
            <span className="text-xs text-[#8B96A5] line-through">${Number(record.oldPrice).toFixed(2)}</span>
          )}
        </div>
      )
    },
    {
      title: 'Condition',
      dataIndex: 'condition',
      key: 'condition',
      render: (text) => {
        let color = 'green';
        if (text === 'Used') color = 'orange';
        if (text === 'Refurbished') color = 'purple';
        return <Tag color={color} className="font-semibold">{text || 'Brand new'}</Tag>;
      }
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      align: 'right',
      render: (_, record) => (
        <Space size="middle">
          <Button 
            type="text" 
            icon={<EditOutlined className="text-[#0D6EFD]" />} 
            onClick={() => navigate(`/dashboard/products/edit/${record._id}`)}
            className="hover:bg-[#E5F1FF] rounded-md"
          />
          <Popconfirm
            title="Delete Product"
            description="Are you sure you want to delete this product?"
            onConfirm={() => handleDelete(record._id)}
            okText="Yes"
            cancelText="No"
            okButtonProps={{ danger: true }}
          >
            <Button 
              type="text" 
              danger 
              icon={<DeleteOutlined />} 
              className="hover:bg-[#FFE5E5] rounded-md"
            />
          </Popconfirm>
        </Space>
      )
    }
  ];

  const expandedRowRender = (record) => {
    return (
      <div className="p-5 bg-[#F7FAFC] rounded-xl border border-[#DEE2E7] flex flex-col gap-4 select-none">
        {/* Description Paragraph */}
        <div className="flex flex-col gap-1.5">
          <span className="block text-xs font-bold text-[#8B96A5] uppercase tracking-wider">Description</span>
          <p className="text-[14px] text-[#505050] leading-relaxed font-medium m-0 max-w-3xl whitespace-pre-line">
            {record.description || 'No description provided.'}
          </p>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#DEE2E7] w-full" />

        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div>
            <span className="text-xs font-bold text-[#8B96A5] uppercase tracking-wider block mb-1">Rating Details</span>
            <span className="text-[13px] text-[#1C1C1C] font-semibold">{record.rating} Stars ({record.ratingValue || '0.0'})</span>
          </div>
          <div>
            <span className="text-xs font-bold text-[#8B96A5] uppercase tracking-wider block mb-1">Orders Count</span>
            <span className="text-[13px] text-[#1C1C1C] font-semibold">{record.ordersCount || 0} Orders</span>
          </div>
          <div>
            <span className="text-xs font-bold text-[#8B96A5] uppercase tracking-wider block mb-1">Stock Quantity</span>
            <span className="text-[13px] text-[#1C1C1C] font-semibold">{record.stock !== undefined ? record.stock : 0} items</span>
          </div>
          <div>
            <span className="text-xs font-bold text-[#8B96A5] uppercase tracking-wider block mb-1">Verified Seller</span>
            <span className="text-[13px] text-[#1C1C1C] font-semibold">{record.verified ? 'Yes' : 'No'}</span>
          </div>
          <div className="sm:col-span-4">
            <span className="text-xs font-bold text-[#8B96A5] uppercase tracking-wider block mb-1">Payment Methods</span>
            <div className="flex gap-1.5 flex-wrap mt-1">
              {record.paymentMethods && record.paymentMethods.length > 0 ? (
                record.paymentMethods.map((method, idx) => (
                  <Tag key={idx} className="bg-white border-[#DEE2E7] text-[#505050] text-[11px] rounded-md px-2 py-0.5 font-semibold">
                    {method}
                  </Tag>
                ))
              ) : (
                <span className="text-xs text-[#8B96A5] italic">None specified</span>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <Title level={4} style={{ margin: 0 }} className="text-[#1C1C1C] font-bold">
            All Products
          </Title>
          <span className="text-xs text-[#8B96A5]">Manage and view all products in the system</span>
        </div>
        <Button 
          type="primary" 
          icon={<PlusOutlined />} 
          onClick={() => navigate('/dashboard/products/add')}
          className="bg-[#0D6EFD] hover:bg-[#0b5ed7] font-bold shadow-none h-10 px-5 flex items-center justify-center rounded-lg"
        >
          Add Product
        </Button>
      </div>

      <Card className="shadow-xs border-[#DEE2E7] rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Spin size="large" />
          </div>
        ) : (
          <Table 
            dataSource={products} 
            columns={columns} 
            rowKey="_id"
            pagination={{ pageSize: 8, showSizeChanger: true }}
            className="border-none"
            scroll={{ x: 'max-content' }}
            expandable={{
              expandedRowRender,
              defaultExpandAllRows: false,
            }}
          />
        )}
      </Card>
    </div>
  );
};

export default All;