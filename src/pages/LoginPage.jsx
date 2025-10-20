import React, { useState } from "react";
import { Form, Input, Button, Typography, Card, message } from "antd";
import { MailOutlined, LockOutlined } from "@ant-design/icons";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8080/auth/login", values, {
        withCredentials: true,
      });

      message.success("Login berhasil!");
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      message.error(err.response?.data?.error || "Login gagal!");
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
            Masuk
          </Title>
          <Text type="secondary">Login ke akun LaundryApp</Text>
        </div>

        <Form layout="vertical" onFinish={onFinish}>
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
              Sign In Now
            </Button>
          </Form.Item>

          <Text>
            Belum punya akun?{" "}
            <Button
              type="link"
              onClick={() => navigate("/")}
              style={{ fontWeight: "bold", padding: 0 }}
            >
              Sign Up Now
            </Button>
          </Text>
        </Form>
      </Card>
    </div>
  );
};

export default Login;
