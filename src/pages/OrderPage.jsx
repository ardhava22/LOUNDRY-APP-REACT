import React, { useState, useEffect } from "react";
import { Table, Button, Modal, Form, Input, message, Card, Typography, Space, Select, Row, Col,} from "antd";
import { ArrowLeftOutlined, PlusOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

const { Text } = Typography;
const { Option } = Select;

const OrderPage = () => {
  const [orders, setOrders] = useState([]);
  const [services, setServices] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const fetchOrders = async () => {
    try {
      const res = await api.get("/orders");
      setOrders(res.data || []);
    } catch (err) {
      message.error("Gagal mengambil data pesanan");
    }
  };

  const fetchServices = async () => {
    try {
      const res = await api.get("/services");
      setServices(res.data || []);
    } catch (err) {
      message.error("Gagal mengambil data layanan");
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchServices();
  }, []);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const payload = {
        customer_name: values.customer_name,
        service_id: parseInt(values.service_id, 10),
        quantity: parseInt(values.quantity, 10),
        total_price: parseFloat(values.total_price),
      };

      if (editing) {
        await api.put(`/orders/${editing.id}`, payload);
        message.success("Pesanan berhasil diperbarui!");
      } else {
        await api.post("/orders", payload);
        message.success("Pesanan berhasil ditambahkan!");
      }

      setIsModalOpen(false);
      form.resetFields();
      setEditing(null);
      fetchOrders();
    } catch (err) {
      console.error(err);
      message.error(err.response?.data?.error || "Gagal menyimpan data");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/orders/${id}`);
      message.success("Pesanan berhasil dihapus!");
      fetchOrders();
    } catch (err) {
      message.error("Gagal menghapus pesanan");
    }
  };

  const columns = [
    {
      title: "Nama Pelanggan",
      dataIndex: "customer_name",
      key: "customer_name",
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: "Layanan",
      dataIndex: "service_name",
      key: "service_name",
      render: (text) => <Text>{text || "Tidak ada layanan"}</Text>,
    },
    {
      title: "Jumlah",
      dataIndex: "quantity",
      key: "quantity",
      render: (qty) => <Text>{qty} pcs</Text>,
    },
    {
      title: "Total Harga",
      dataIndex: "total_price",
      key: "total_price",
      render: (value) => <Text>Rp {value.toLocaleString()}</Text>,
    },
    {
      title: "Tanggal",
      dataIndex: "created_at",
      key: "created_at",
      render: (text) => (
        <Text type="secondary">
          {text ? new Date(text).toLocaleDateString() : "-"}
        </Text>
      ),
    },
    {
      title: "Aksi",
      key: "action",
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            onClick={() => {
              setEditing(record);
              form.setFieldsValue({
                customer_name: record.customer_name,
                quantity: record.quantity,
                total_price: record.total_price,
              });
              setIsModalOpen(true);
            }}
          >
            Edit
          </Button>
          <Button type="link" danger onClick={() => handleDelete(record.id)}>
            Hapus
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f0f6ff",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          background: "#3b82f6",
          color: "white",
          borderBottomLeftRadius: "40px",
          borderBottomRightRadius: "40px",
          padding: "30px 24px 80px",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>
            <h2 style={{ fontWeight: 600, fontSize: "22px", marginBottom: 4 }}>
              Daftar Pesanan
            </h2>
            <p style={{ opacity: 0.9 }}>Kelola pesanan pelanggan laundry</p>
          </div>
          <img
            src="https://cdn-icons-png.flaticon.com/512/3082/3082031.png"
            alt="order"
            width={70}
            height={70}
            style={{ position: "absolute", right: 24, top: 20 }}
          />
        </div>
      </div>

      <div
        style={{
          marginTop: "-60px",
          padding: "0 20px 60px",
          position: "relative",
          zIndex: 2,
        }}
      >
        <Card
          style={{
            borderRadius: "20px",
            padding: "16px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 16,
              alignItems: "center",
            }}
          >
            <Button
              type="default"
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate("/dashboard")}
            >
              Kembali
            </Button>

            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setIsModalOpen(true)}
            >
              Tambah Pesanan
            </Button>
          </div>

          {}
          <div className="order-table" style={{ display: "none" }}>
            <Table
              bordered
              dataSource={orders}
              columns={columns}
              rowKey="id"
              pagination={{ pageSize: 5 }}
              style={{ background: "#fff", borderRadius: 8 }}
            />
          </div>

          {}
          <div className="order-cards">
            <Row gutter={[16, 16]}>
              {orders.map((order) => (
                <Col xs={24} sm={12} lg={8} key={order.id}>
                  <Card
                    hoverable
                    style={{
                      borderRadius: "16px",
                      boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                    }}
                  >
                    <h3 style={{ color: "#1677ff", marginBottom: 4 }}>
                      {order.customer_name}
                    </h3>
                    <p style={{ margin: 0, color: "#555" }}>
                      {order.service_name}
                    </p>
                    <p style={{ margin: "4px 0", color: "#555" }}>
                      Jumlah: {order.quantity} pcs
                    </p>
                    <p
                      style={{ margin: 0, color: "#1677ff", fontWeight: 500 }}
                    >
                      Rp {order.total_price.toLocaleString()}
                    </p>
                    <Space style={{ marginTop: 10 }}>
                      <Button
                        size="small"
                        onClick={() => {
                          setEditing(order);
                          form.setFieldsValue({
                            customer_name: order.customer_name,
                            quantity: order.quantity,
                            total_price: order.total_price,
                          });
                          setIsModalOpen(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="small"
                        danger
                        onClick={() => handleDelete(order.id)}
                      >
                        Hapus
                      </Button>
                    </Space>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        </Card>
      </div>

      {}
      <Modal
        open={isModalOpen}
        title={editing ? "Edit Pesanan" : "Tambah Pesanan"}
        okText="Simpan"
        cancelText="Batal"
        onCancel={() => {
          setIsModalOpen(false);
          setEditing(null);
          form.resetFields();
        }}
        onOk={handleSubmit}
      >
        <Form layout="vertical" form={form}>
          <Form.Item
            name="customer_name"
            label="Nama Pelanggan"
            rules={[{ required: true, message: "Masukkan nama pelanggan" }]}
          >
            <Input placeholder="Contoh: Budi Santoso" />
          </Form.Item>

          <Form.Item
            name="service_id"
            label="Pilih Layanan"
            rules={[{ required: true, message: "Pilih layanan" }]}
          >
            <Select placeholder="Pilih jenis layanan">
              {services.map((service) => (
                <Option key={service.id} value={service.id}>
                  {service.name} - Rp {service.price.toLocaleString()}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="quantity"
            label="Jumlah"
            rules={[{ required: true, message: "Masukkan jumlah" }]}
          >
            <Input type="number" min={1} placeholder="Contoh: 2" />
          </Form.Item>

          <Form.Item
            name="total_price"
            label="Total Harga"
            rules={[{ required: true, message: "Masukkan total harga" }]}
          >
            <Input type="number" placeholder="Contoh: 20000" />
          </Form.Item>
        </Form>
      </Modal>

      <style>{`
        @media (min-width: 992px) {
          .order-table { display: block; }
          .order-cards { display: none; }
        }
      `}</style>
    </div>
  );
};

export default OrderPage;
