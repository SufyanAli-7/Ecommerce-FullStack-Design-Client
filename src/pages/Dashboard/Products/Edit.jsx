import React, { useEffect, useState } from 'react';
import { Card, Form, Input, Button, InputNumber, Select, Switch, Upload, Typography, Space, Spin, Image } from 'antd';
import { UploadOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const { Title } = Typography;
const { TextArea } = Input;

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [existingImage, setExistingImage] = useState("");
  const backendUrl = import.meta.env.VITE_BACKEND_URL || "";

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        axios.defaults.withCredentials = true;
        const res = await axios.get(`${backendUrl}/api/products/${id}`);
        if (res.data.success) {
          const product = res.data.product;
          setExistingImage(product.image);
          
          form.setFieldsValue({
            title: product.title,
            brand: product.brand,
            price: product.price,
            oldPrice: product.oldPrice,
            category: product.category,
            condition: product.condition,
            rating: product.rating,
            ratingValue: product.ratingValue,
            ordersCount: product.ordersCount,
            stock: product.stock,
            paymentMethods: product.paymentMethods,
            verified: product.verified,
            description: product.description,
          });
        }
      } catch (err) {
        console.error("Error fetching product details:", err);
        if (window.toastify) {
          window.toastify("Failed to fetch product details", "error");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, form, backendUrl]);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      const formData = new FormData();
      
      // Append standard text fields
      Object.keys(values).forEach(key => {
        if (values[key] !== undefined && values[key] !== null) {
          if (key === 'paymentMethods') {
            formData.append(key, JSON.stringify(values[key]));
          } else {
            formData.append(key, values[key]);
          }
        }
      });

      // Append image file if changed
      if (fileList.length > 0) {
        formData.append("image", fileList[0]);
      }

      axios.defaults.withCredentials = true;
      const res = await axios.put(`${backendUrl}/api/products/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (res.data.success) {
        if (window.toastify) {
          window.toastify(res.data.message || "Product updated successfully", "success");
        }
        navigate('/dashboard/products');
      }
    } catch (err) {
      console.error("Error updating product:", err);
      const errMsg = err.response?.data?.message || "Failed to update product";
      if (window.toastify) {
        window.toastify(errMsg, "error");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const uploadProps = {
    onRemove: () => {
      setFileList([]);
    },
    beforeUpload: (file) => {
      setFileList([file]);
      return false; // prevent automatic upload
    },
    fileList,
    maxCount: 1
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-40">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-4">
        <Button 
          icon={<ArrowLeftOutlined />} 
          onClick={() => navigate('/dashboard/products')}
          className="border-[#DEE2E7] hover:border-[#0D6EFD] hover:text-[#0D6EFD]"
        />
        <div>
          <Title level={4} style={{ margin: 0 }} className="text-[#1C1C1C] font-bold">
            Edit Product
          </Title>
          <span className="text-xs text-[#8B96A5]">Update product details, brand, condition, and specs</span>
        </div>
      </div>

      <Card className="shadow-xs border-[#DEE2E7] rounded-xl p-3">
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          requiredMark="optional"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
            <Form.Item
              name="title"
              label={<span className="font-semibold text-[#1C1C1C]">Product Title</span>}
              rules={[{ required: true, message: 'Please input product title' }]}
            >
              <Input placeholder="e.g. Canon Camera EOS 2000" className="h-10 rounded-md border-[#DEE2E7]" />
            </Form.Item>

            <Form.Item
              name="brand"
              label={<span className="font-semibold text-[#1C1C1C]">Brand</span>}
              rules={[{ required: true, message: 'Please input brand name' }]}
            >
              <Input placeholder="e.g. Canon, Apple, Samsung" className="h-10 rounded-md border-[#DEE2E7]" />
            </Form.Item>

            <Form.Item
              name="price"
              label={<span className="font-semibold text-[#1C1C1C]">Price ($)</span>}
              rules={[{ required: true, message: 'Please input price' }]}
            >
              <InputNumber 
                min={0} 
                className="w-full h-10 rounded-md border-[#DEE2E7] flex items-center" 
                placeholder="99.00"
              />
            </Form.Item>

            <Form.Item
              name="oldPrice"
              label={<span className="font-semibold text-[#1C1C1C]">Old Price ($)</span>}
            >
              <InputNumber 
                min={0} 
                className="w-full h-10 rounded-md border-[#DEE2E7] flex items-center" 
                placeholder="120.00"
              />
            </Form.Item>

            <Form.Item
              name="category"
              label={<span className="font-semibold text-[#1C1C1C]">Category</span>}
              rules={[{ required: true, message: 'Please select category' }]}
            >
              <Select className="h-10 rounded-md" placeholder="Select category">
                <Select.Option value="Electronics">Electronics</Select.Option>
                <Select.Option value="Clothes">Clothes</Select.Option>
                <Select.Option value="Furniture">Furniture</Select.Option>
                <Select.Option value="Sports">Sports</Select.Option>
                <Select.Option value="Kitchen">Kitchen</Select.Option>
                <Select.Option value="Others">Others</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="condition"
              label={<span className="font-semibold text-[#1C1C1C]">Condition</span>}
              rules={[{ required: true, message: 'Please select condition' }]}
            >
              <Select className="h-10 rounded-md">
                <Select.Option value="Brand new">Brand new</Select.Option>
                <Select.Option value="Refurbished">Refurbished</Select.Option>
                <Select.Option value="Used">Used</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              name="rating"
              label={<span className="font-semibold text-[#1C1C1C]">Rating (Stars 0-5)</span>}
            >
              <InputNumber min={0} max={5} className="w-full h-10 rounded-md border-[#DEE2E7] flex items-center" />
            </Form.Item>

            <Form.Item
              name="ratingValue"
              label={<span className="font-semibold text-[#1C1C1C]">Rating Value (e.g. 7.5)</span>}
            >
              <Input placeholder="e.g. 7.5" className="h-10 rounded-md border-[#DEE2E7]" />
            </Form.Item>

            <Form.Item
              name="ordersCount"
              label={<span className="font-semibold text-[#1C1C1C]">Orders Count</span>}
            >
              <InputNumber min={0} className="w-full h-10 rounded-md border-[#DEE2E7] flex items-center" />
            </Form.Item>

            <Form.Item
              name="stock"
              label={<span className="font-semibold text-[#1C1C1C]">Stock Quantity</span>}
              rules={[{ required: true, message: 'Please input stock quantity' }]}
            >
              <InputNumber min={0} className="w-full h-10 rounded-md border-[#DEE2E7] flex items-center" placeholder="10" />
            </Form.Item>

            <Form.Item
              name="paymentMethods"
              label={<span className="font-semibold text-[#1C1C1C]">Payment Methods</span>}
            >
              <Select mode="multiple" className="w-full rounded-md" placeholder="Select payment options">
                <Select.Option value="Card">Card</Select.Option>
                <Select.Option value="Cash">Cash</Select.Option>
                <Select.Option value="PayPal">PayPal</Select.Option>
                <Select.Option value="Installments">Installments</Select.Option>
              </Select>
            </Form.Item>

            <Form.Item
              label={<span className="font-semibold text-[#1C1C1C]">Product Image</span>}
              extra={<span className="text-xs text-[#8B96A5]">Leave blank to keep current image</span>}
            >
              <div className="flex items-center gap-4">
                {existingImage && (
                  <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#DEE2E7] bg-white flex items-center justify-center shrink-0">
                    <Image
                      src={existingImage}
                      alt="current"
                      width={48}
                      height={48}
                      className="object-contain"
                      fallback="https://placehold.co/100x100?text=No+Image"
                      preview={true}
                    />
                  </div>
                )}
                <Upload {...uploadProps}>
                  <Button icon={<UploadOutlined />} className="h-10 rounded-md border-[#DEE2E7]">
                    Change Image
                  </Button>
                </Upload>
              </div>
            </Form.Item>

            <Form.Item
              name="verified"
              label={<span className="font-semibold text-[#1C1C1C]">Verified Seller</span>}
              valuePropName="checked"
            >
              <Switch checkedChildren="Yes" unCheckedChildren="No" />
            </Form.Item>
          </div>

          <Form.Item
            name="description"
            label={<span className="font-semibold text-[#1C1C1C]">Description</span>}
            rules={[{ required: true, message: 'Please input product description' }]}
          >
            <TextArea rows={4} placeholder="Type description details here..." className="rounded-md border-[#DEE2E7]" />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0 }} className="text-end">
            <Space>
              <Button onClick={() => navigate('/dashboard/products')} className="h-10 px-5 rounded-lg border-[#DEE2E7]">
                Cancel
              </Button>
              <Button
                type="primary"
                htmlType="submit"
                loading={submitting}
                className="bg-[#0D6EFD] hover:bg-[#0b5ed7] border-none font-bold shadow-none h-10 px-6 rounded-lg flex items-center"
              >
                Save Changes
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};

export default Edit;