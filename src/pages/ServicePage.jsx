import React, { useState, useEffect } from "react";
import {
  Table,
  Button,
  Modal,
  Form,
  Input,
  message,
  Card,
  Typography,
  Space,
  Row,
  Col,
} from "antd";
import { ArrowLeftOutlined, PlusOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

const { Text } = Typography;

const ServicePage = () => {
  const [services, setServices] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const fetchServices = async () => {
    try {
      const res = await api.get("/services");
      setServices(res.data || []);
    } catch (err) {
      message.error("Gagal mengambil data layanan");
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      const payload = {
        name: values.name,
        price: parseInt(values.price, 10),
        description: values.description || "",
      };

      if (editing) {
        await api.put(`/services/${editing.id}`, payload);
        message.success("Layanan berhasil diperbarui!");
      } else {
        await api.post("/services", payload);
        message.success("Layanan berhasil ditambahkan!");
      }

      setIsModalOpen(false);
      form.resetFields();
      setEditing(null);
      fetchServices();
    } catch (err) {
      console.error(err);
      message.error(err.response?.data?.error || "Gagal menyimpan data");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/services/${id}`);
      message.success("Layanan berhasil dihapus!");
      fetchServices();
    } catch (err) {
      message.error("Gagal menghapus layanan");
    }
  };

  const columns = [
    {
      title: "Nama Layanan",
      dataIndex: "name",
      key: "name",
      render: (text) => <Text strong>{text}</Text>,
    },
    {
      title: "Harga",
      dataIndex: "price",
      key: "price",
      render: (value) => <Text>Rp {value.toLocaleString()}</Text>,
    },
    {
      title: "Deskripsi",
      dataIndex: "description",
      key: "description",
      render: (text) => <Text type="secondary">{text || "-"}</Text>,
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
              form.setFieldsValue(record);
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
      {}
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
              Daftar Layanan
            </h2>
            <p style={{ opacity: 0.9 }}>Kelola jenis layanan laundry</p>
          </div>
          <img
            src="https://cdn-icons-png.flaticon.com/512/740/740878.png"
            alt="service"
            width={70}
            height={70}
            style={{ position: "absolute", right: 24, top: 20 }}
          />
        </div>
      </div>

      {}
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
              Tambah Layanan
            </Button>
          </div>

          {}
          <div className="service-table" style={{ display: "none" }}>
            <Table
              bordered
              dataSource={services}
              columns={columns}
              rowKey="id"
              pagination={{ pageSize: 5 }}
              style={{ background: "#fff", borderRadius: 8 }}
            />
          </div>

          {}
          <div className="service-cards">
            <Row gutter={[16, 16]}>
              {services.map((service) => (
                <Col xs={24} sm={12} lg={8} key={service.id}>
                  <Card
                    hoverable
                    style={{
                      borderRadius: "16px",
                      boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                    }}
                  >
                    <h3 style={{ color: "#1677ff", marginBottom: 4 }}>
                      {service.name}
                    </h3>
                    <p style={{ margin: 0, color: "#555" }}>
                      Rp {service.price.toLocaleString()}
                    </p>
                    <p style={{ margin: "4px 0", color: "#777" }}>
                      {service.description || "-"}
                    </p>
                    <Space style={{ marginTop: 10 }}>
                      <Button
                        size="small"
                        onClick={() => {
                          setEditing(service);
                          form.setFieldsValue(service);
                          setIsModalOpen(true);
                        }}
                      >
                        Edit
                      </Button>
                      <Button
                        size="small"
                        danger
                        onClick={() => handleDelete(service.id)}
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
        title={editing ? "Edit Layanan" : "Tambah Layanan"}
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
            name="name"
            label="Nama Layanan"
            rules={[{ required: true, message: "Masukkan nama layanan" }]}
          >
            <Input placeholder="Contoh: Cuci Kering" />
          </Form.Item>

          <Form.Item
            name="price"
            label="Harga"
            rules={[{ required: true, message: "Masukkan harga layanan" }]}
          >
            <Input type="number" placeholder="Contoh: 10000" />
          </Form.Item>

          <Form.Item name="description" label="Deskripsi">
            <Input.TextArea
              rows={3}
              placeholder="Contoh: Layanan cuci kering tanpa setrika"
            />
          </Form.Item>
        </Form>
      </Modal>

      {}
      <style>{`
        @media (min-width: 992px) {
          .service-table { display: block; }
          .service-cards { display: none; }
        }
      `}</style>
    </div>
  );
};

export default ServicePage;
