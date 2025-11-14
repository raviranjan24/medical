import { useState } from "react";
import { Container, Row, Col, Form, FormGroup, Input, Label, Button } from "reactstrap";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { loginData } from "../../utils/loginData";
import { saveUser } from "../../utils/auth";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // const handleSubmit = (e: any) => {
  //   e.preventDefault();
  //   const checkUser = loginData.find(
  //     (u) => u.email === email && u.password === password
  //   );

  //   if (checkUser) {
  //     localStorage.setItem("isLogin", "true");
  //     const { password, ...userData } = checkUser;
  //     localStorage.setItem("userData", JSON.stringify(userData));
  //     toast.success("Login Successful...");
  //     navigate("/dashboard");
  //   } else {
  //     toast.error("Invalid email or password.");
  //   }
  // };

  const handleSubmit = (e:any) => {
    e.preventDefault();
    const user = loginData.find(u => u.email === email && u.password === password);
    if (!user) {
      toast.error("Invalid email or password.");
      return;
    }
    const { password: _p, ...userData } = user;
    saveUser(userData);
    toast.success("Login Successful...");
    setTimeout(() => {
      navigate("/dashboard");
    }, 700);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#e8f1ff,#f7fbff)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "25px",
      }}
    >
      <Container
        style={{
          background: "#ffffff",
          borderRadius: "25px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
          overflow: "hidden",
          maxWidth: "950px",
          padding: "0px",
        }}
      >
        <Row className="g-0">
          <Col
            md="6"
            className="p-5"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <h3
              className="fw-bold mb-2"
              style={{ color: "#1a3d7c", fontWeight: 700 }}
            >
              Login
            </h3>

            <p className="text-muted mb-4" style={{ fontSize: "14px" }}>
              Welcome back! Please login to continue.
            </p>

            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label style={{ fontSize: "13px", fontWeight: 500 }}>Email</Label>
                <Input
                  type="email"
                  placeholder="demo@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    borderRadius: "12px",
                    padding: "12px",
                    fontSize: "14px",
                  }}
                />
              </FormGroup>

              <FormGroup className="mt-3">
                <Label style={{ fontSize: "13px", fontWeight: 500 }}>Password</Label>
                <Input
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{
                    borderRadius: "12px",
                    padding: "12px",
                    fontSize: "14px",
                  }}
                />
              </FormGroup>

              <Button
                type="submit"
                block
                style={{
                  marginTop: "20px",
                  background: "linear-gradient(90deg,#1a73e8,#4f9cf9)",
                  border: "none",
                  borderRadius: "12px",
                  padding: "12px",
                  fontSize: "16px",
                  fontWeight: 600,
                }}
              >
                Login
              </Button>
            </Form>
          </Col>
          <Col
            md="6"
            className="d-none d-md-flex align-items-center justify-content-center"
            style={{
              background: "linear-gradient(135deg,#d9e8ff,#bcd3ff)",
              padding: "40px",
              position: "relative",
            }}
          >
            <img
              src="./doctor.png"
              alt="doctor"
              style={{ width: "500px", zIndex: 2 }}
            />

            <div
              style={{
                position: "absolute",
                top: 0,
                right: "-40px",
                width: "140px",
                height: "100%",
                background: "#fff",
                opacity: 0.2,
                borderRadius: "90px 0 0 90px",
              }}
            ></div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Login;
