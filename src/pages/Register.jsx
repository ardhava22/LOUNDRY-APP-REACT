  import React, { useState } from "react";
  import { Form, Input, Button, Typography, message, Card } from "antd";
  import { MailOutlined, LockOutlined, UserOutlined } from "@ant-design/icons";
  import api from "../api/api";
  import { useNavigate } from "react-router-dom";

  const { Title, Text } = Typography;

  const Register = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values) => {
      setLoading(true);
      try {
        const res = await api.post("auth/register", {
          name: values.name,
          email: values.email,
          password: values.password,
        });

        message.success(res.data.message || "Registrasi berhasil!");
        navigate("/login");
      } catch (err) {
        message.error(err.response?.data?.error || "Gagal mendaftar");
      } finally {
        setLoading(false);
      }
    };

    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#f5f9ff",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Card
          style={{
            width: 360,
            textAlign: "center",
            borderRadius: 20,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <div style={{ marginBottom: 24 }}>
            <img
              src="https://cdn-icons-png.flaticon.com/128/11520/11520437.png"
              alt="logo"
              width={64}
            />
            <Title level={3} style={{ marginTop: 8 }}>
              Daftar
            </Title>
            <Text type="secondary">Buat akun LaundryApp</Text>
          </div>

          <Form layout="vertical" onFinish={onFinish}>
            <Form.Item
              name="name"
              rules={[{ required: true, message: "Nama wajib diisi" }]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="Nama Lengkap"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="email"
              rules={[
                { required: true, message: "Email wajib diisi" },
                { type: "email", message: "Format email tidak valid" },
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder="Email"
                size="large"
              />
            </Form.Item>

            <Form.Item
              name="password"
              rules={[{ required: true, message: "Password wajib diisi" }]}
            >
              <Input.Password
                prefix={<LockOutlined />}
                placeholder="Password"
                size="large"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                loading={loading}
                style={{
                  borderRadius: 20,
                  backgroundColor: "#3b82f6",
                }}
              >
                Sign Up Now
              </Button>
            </Form.Item>

            <Text>
              Sudah punya akun?{" "}
              <Button
                type="link"
                onClick={() => navigate("/login")}
                style={{ fontWeight: "bold", padding: 0 }}
              >
                Sign In Now
              </Button>
            </Text>

          </Form>
        </Card>
      </div>
    );
  };

  export default Register;
