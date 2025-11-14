import React, { useEffect, useMemo, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Input,
  Button,
  FormGroup,
  Label,
} from "reactstrap";
import { usePatients } from "../../contexts/PatientsContext";
import { medicines } from "../../utils/medicines";
import Navbar from "../../navigation/navbar";
import { getUser } from "../../utils/auth";

const PRIORITY_ORDER: Record<string, number> = { High: 0, Medium: 1, Low: 2 };

const DoctorPanel: React.FC<{ doctorIdProp?: string | null }> = ({ doctorIdProp = null }) => {
  const user = getUser() || {};
  const { doctors, patients, updatePatientStatus } = usePatients();
  const doctor = doctors.find((d) => d.id === doctorIdProp) || doctors[0];
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [action, setAction] = useState<"none" | "video" | "refer" | "medicine">("none");
  const [selectedMeds, setSelectedMeds] = useState<string[]>([]);
  const [printed, setPrinted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim().toLowerCase()), 300);
    return () => clearTimeout(t);
  }, [query]);

  const myPatients = useMemo(
    () => patients.filter((p: any) => p.doctorId === doctor.id && p.status !== "done"),
    [patients, doctor.id]
  );

  const filtered = useMemo(() => {
    const q = debounced;
    const arr = myPatients.filter((p: any) => p.name.toLowerCase().includes(q));
    arr.sort((a: any, b: any) => {
      const pa = PRIORITY_ORDER[a.priority] ?? 1;
      const pb = PRIORITY_ORDER[b.priority] ?? 1;
      if (pa !== pb) return pa - pb;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
    return arr;
  }, [myPatients, debounced]);

  const handleSelectPatient = (p: any) => {
    setSelectedPatient(p);
    setAction("none");
    setSelectedMeds([]);
    setPrinted(false);
  };

  const handleToggleMed = (medId: string, checked: boolean) => {
    setSelectedMeds((prev) => (checked ? [...prev, medId] : prev.filter((id) => id !== medId)));
    setPrinted(false);
  };

  const handlePrint = () => {
    if (!selectedPatient || selectedMeds.length === 0) return;
    console.log("Prescription printed for:", selectedPatient.name, "meds:", selectedMeds);
    setPrinted(true);
  };

  const handleMarkDone = () => {
    if (!selectedPatient) return;
    updatePatientStatus(selectedPatient.id, "done");
    setSelectedPatient(null);
    setAction("none");
    setSelectedMeds([]);
    setPrinted(false);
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

        <Container>
          <Row className="mb-3 align-items-center">
            <Col>
              <h4 style={{ margin: 0 }}>Patient Queue</h4>
              <small className="text-muted">{doctor?.name}</small>
            </Col>
          </Row>

          <Row>
            <Col md={8}>
              <Card style={{ padding: 12 }}>
                <Row className="mb-2 align-items-center">
                  <Col md={8}>
                    <FormGroup className="mb-0">
                      <Input
                        placeholder="Search patient name..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                    </FormGroup>
                  </Col>
                  <Col md={4} className="text-end">
                    <div style={{ color: "#666" }}>
                      <strong>{filtered.length}</strong> in queue
                    </div>
                  </Col>
                </Row>

                <div style={{ maxHeight: 680, overflow: "auto", paddingRight: 6 }}>
                  {filtered.length === 0 ? (
                    <div style={{ padding: 20, color: "#666" }}>No patients found.</div>
                  ) : (
                    filtered.map((p: any) => {
                      const color = p.priority === "High" ? "#ff6b6b" : p.priority === "Medium" ? "#ffb86b" : "#7cd389";
                      return (
                        <Card
                          key={p.id}
                          onClick={() => handleSelectPatient(p)}
                          style={{
                            marginBottom: 10,
                            cursor: "pointer",
                            boxShadow: selectedPatient?.id === p.id ? "0 8px 24px rgba(25,118,210,0.12)" : undefined,
                          }}
                        >
                          <CardBody style={{ display: "flex", gap: 12, alignItems: "center" }}>
                            <div style={{ width: 8, height: 56, borderRadius: 6, background: color }} />
                            <div style={{ flex: 1 }}>
                              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <strong>{p.name}</strong>
                                <small style={{ color: "#666" }}>{new Date(p.createdAt).toLocaleTimeString()}</small>
                              </div>
                              <div style={{ color: "#666", marginTop: 6 }}>
                                Age: {p.age} • {p.priority}
                              </div>
                              {p.details && <div style={{ marginTop: 6, color: "#444" }}>{p.details}</div>}
                            </div>
                          </CardBody>
                        </Card>
                      );
                    })
                  )}
                </div>
              </Card>
            </Col>

            <Col md={4}>
              <Card style={{ padding: 12 }}>
                <CardBody>
                  {selectedPatient ? (
                    <>
                      <h5 style={{ marginTop: 0 }}>{selectedPatient.name}</h5>
                      <div className="text-muted">
                        Age: {selectedPatient.age} • Priority: <strong>{selectedPatient.priority}</strong>
                      </div>
                      {selectedPatient.details && <p style={{ fontStyle: "italic", marginTop: 8 }}>{selectedPatient.details}</p>}

                      <FormGroup>
                        <Label for="actionSelect">Select Action</Label>
                        <Input
                          id="actionSelect"
                          type="select"
                          value={action}
                          onChange={(e) => {
                            setAction(e.target.value as any);
                            setSelectedMeds([]);
                            setPrinted(false);
                          }}
                        >
                          <option value="none">-- Select Action --</option>
                          <option value="video">Video Call</option>
                          <option value="refer">Refer to Hospital</option>
                          <option value="medicine">Medicine Prescription</option>
                        </Input>
                      </FormGroup>

                      {action === "medicine" && (
                        <>
                          <div style={{ marginTop: 10 }}>
                            <strong>Select Medicines</strong>
                            <div style={{ marginTop: 8 }}>
                              {medicines.map((m) => {
                                const checked = selectedMeds.includes(m.id);
                                return (
                                  <FormGroup check key={m.id}>
                                    <Label check>
                                      <Input
                                        type="checkbox"
                                        checked={checked}
                                        onChange={(e) => handleToggleMed(m.id, (e.target as HTMLInputElement).checked)}
                                      />{" "}
                                      {m.name}
                                    </Label>
                                  </FormGroup>
                                );
                              })}
                            </div>

                            <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                              <Button color="primary" onClick={handlePrint} disabled={selectedMeds.length === 0}>
                                Print Prescription
                              </Button>
                              <Button color="success" onClick={handleMarkDone} disabled={!(selectedMeds.length > 0 && printed)}>
                                Mark as Done
                              </Button>
                            </div>

                            <div style={{ marginTop: 10 }}>
                              <small className="text-muted">{printed ? "Prescription printed." : "Prescription not printed."}</small>
                            </div>
                          </div>
                        </>
                      )}

                      {action === "video" && (
                        <div style={{ marginTop: 12 }}>
                          <Button color="secondary" onClick={() => alert("Video call (mock)")}>
                            Start Video Call
                          </Button>
                        </div>
                      )}

                      {action === "refer" && (
                        <div style={{ marginTop: 12 }}>
                          <Button color="warning" onClick={() => alert("Refer to hospital (mock)")}>
                            Refer
                          </Button>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-muted">Select a patient from the list to view actions</div>
                  )}
                </CardBody>
              </Card>
            </Col>
          </Row>
        </Container>
      </main>
    </div>
  );
};

export default DoctorPanel;