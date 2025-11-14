import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePatients } from "../../contexts/PatientsContext";
import {
  Form, FormGroup, Label, Input, Row, Col, Button, Card, CardBody
} from "reactstrap";
import { getUser} from "../../utils/auth";
import Navbar from "../../navigation/navbar";

const VisionCenter = () => {
  const navigate = useNavigate();
  const user = getUser() || {};
  const { doctors, addPatient } = usePatients();
  const [form, setForm] = useState({ name: "", age: "", details: "", priority: "Medium", doctorId: "" });

  const onSubmit = (e: any) => {
    e.preventDefault();
    if (!form.name.trim()) return alert("Name required");
    if (!form.age || Number(form.age) <= 0) return alert("Valid age required");
    if (!form.doctorId) return alert("Choose doctor");
    addPatient({
      name: form.name.trim(),
      age: Number(form.age),
      details: form.details.trim(),
      priority: form.priority,
      doctorId: form.doctorId
    });
    setForm({ name: "", age: "", details: "", priority: "Medium", doctorId: "" });
    alert("Patient registered and assigned with status pending");
  };

  return (
    <div className="he-layout">
      <Navbar />
      <main className="he-main">
        <header className="he-topbar">
          <div>
            <h1 className="he-title">Good morning, <span className="he-accent">{user.name ?? "Guest"}</span></h1>
          </div>
          <div className="he-topbar-right">
            <div className="he-role">{(user.role || "").toUpperCase()}</div>
          </div>
        </header>
        <Card className="shadow-sm mt-3">
          <CardBody>
            <h4 className="mb-3">Register Patient</h4>
            <Form onSubmit={onSubmit}>
              <Row>
                <Col md={8}>
                  <FormGroup>
                    <Label for="name">Name *</Label>
                    <Input
                      id="name"
                      value={form.name}
                      placeholder="Enter patient name"
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </FormGroup>
                </Col>

                <Col md={4}>
                  <FormGroup>
                    <Label for="age">Age *</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="Age"
                      value={form.age}
                      onChange={(e) => setForm({ ...form, age: e.target.value })}
                    />
                  </FormGroup>
                </Col>
              </Row>

              <FormGroup>
                <Label for="details">Details</Label>
                <Input
                  id="details"
                  type="textarea"
                  rows="4"
                  placeholder="Write symptoms or other details"
                  value={form.details}
                  onChange={(e) => setForm({ ...form, details: e.target.value })}
                />
              </FormGroup>

              <Row>
                <Col md={6}>
                  <FormGroup>
                    <Label for="priority">Priority</Label>
                    <Input
                      id="priority"
                      type="select"
                      value={form.priority}
                      onChange={(e) => setForm({ ...form, priority: e.target.value })}
                    >
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </Input>
                  </FormGroup>
                </Col>

                <Col md={6}>
                  <FormGroup>
                    <Label for="doctorId">Assign Doctor *</Label>
                    <Input
                      id="doctorId"
                      type="select"
                      value={form.doctorId}
                      onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                    >
                      <option value="">-- Select Doctor --</option>
                      {doctors.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.name}
                        </option>
                      ))}
                    </Input>
                  </FormGroup>
                </Col>
              </Row>

              <div className="d-flex justify-content-end gap-2 mt-3">
                <Button color="secondary" type="button" onClick={() => navigate(-1)}>
                  Cancel
                </Button>
                <Button color="primary" type="submit">
                  Register & Assign
                </Button>
              </div>
            </Form>
          </CardBody>
        </Card>

      </main>
    </div>
  );
};

export default VisionCenter;