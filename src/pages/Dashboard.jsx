import React, { useEffect, useState } from "react";
import { Card, Button, Row, Col, message, Spin } from "antd";
import { useNavigate } from "react-router-dom";
import { getServices } from "../api/serviceApi";
import { getOrders } from "../api/orderApi";
import { LogoutOutlined } from "@ant-design/icons";

const Dashboard = () => {
  const [serviceCount, setServiceCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesRes, ordersRes] = await Promise.all([
          getServices(),
          getOrders(),
        ]);
        setServiceCount(servicesRes.data.length);
        setOrderCount(ordersRes.data.length);
      } catch (err) {
        message.error("Gagal memuat data dashboard!");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  

  const handleLogout = () => {
    localStorage.removeItem("token");
    message.success("Berhasil logout!");
    setTimeout(() => navigate("/login"), 600);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-[#f0f6ff]">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f0f6ff",
        padding: "0",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {}
      <div
        style={{
          background: "#3b82f6  ",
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
              Halo, Admin! 👋
            </h2>
            <p style={{ opacity: 0.9 }}>Cuci apa hari ini?</p>
          </div>
          <img
            src="https://cdn-icons-png.flaticon.com/512/3176/3176363.png"
            alt="laundry"
            width={70}
            height={70}
            style={{ position: "absolute", right: 24, top: 20 }}
          />
        </div>
      </div>

      {}
      <div
        style={{
          marginTop: "-50px",
          padding: "0 20px",
          position: "relative",
          zIndex: 2,
        }}
      >
        <Row gutter={[16, 16]}>
          <Col span={12}>
            <Card
              hoverable
              style={{
                borderRadius: "20px",
                textAlign: "center",
                backgroundColor: "#ffffff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              }}
              onClick={() => navigate("/service")}
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/2921/2921822.png"
                alt="service"
                width={60}
                height={60}
              />
              <h3 style={{ color: "#1677ff", marginTop: "8px" }}>
                {serviceCount}
              </h3>
              <p style={{ margin: 0, color: "#555" }}>Total Layanan</p>
            </Card>
          </Col>

          <Col span={12}>
            <Card
              hoverable
              style={{
                borderRadius: "20px",
                textAlign: "center",
                backgroundColor: "#ffffff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              }}
              onClick={() => navigate("/order")}
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/3082/3082031.png"
                alt="order"
                width={60}
                height={60}
              />
              <h3 style={{ color: "#52c41a", marginTop: "8px" }}>
                {orderCount}
              </h3>
              <p style={{ margin: 0, color: "#555" }}>Total Pesanan</p>
            </Card>
          </Col>
        </Row>

        {}
        <Card
          style={{
            marginTop: "20px",
            borderRadius: "20px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <h4 style={{ marginBottom: 0, color: "#1677ff" }}>
                Voucher Diskon 🎟️
              </h4>
              <p style={{ margin: 0, color: "#666" }}>Potongan 20% minggu ini</p>
            </div>
            <Button type="link" onClick={() => message.info("Belum aktif")}>
              Lihat Detail
            </Button>
          </div>
        </Card>

        {}
        <Button
          type="primary"
          danger
          icon={<LogoutOutlined />}
          block
          style={{
            borderRadius: "12px",
            marginTop: "30px",
            height: "45px",
            fontWeight: "500",
          }}
          onClick={handleLogout}
        >
          Logout
        </Button>
      </div>
    </div>
  );
};

export default Dashboard;
