import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { FaUserShield, FaUniversity, FaSearch } from "react-icons/fa";
import "./App.css";

// --- StatCard Component ---
function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <h2>{title}</h2>
      <p>{value}</p>
    </div>
  );
}

// --- Landing Page ---
function Landing() {
  return (
    <div className="landing">
      <header className="hero">
        <h1>Blockchain Certificate Verification System</h1>
        <p>Secure • Transparent • Reliable</p>
      </header>

      <main className="portals">
        <div className="card">
          <FaUserShield size={40} className="icon" />
          <h2>Admin Portal</h2>
          <p>School staff can issue and manage certificates securely.</p>
          <Link to="/admin">
            <button>Enter</button>
          </Link>
        </div>

        <div className="card">
          <FaUniversity size={40} className="icon" />
          <h2>Student Portal</h2>
          <p>Students can view and track their academic credentials securely.</p>
          <Link to="/student">
            <button>Enter</button>
          </Link>
        </div>

        <div className="card">
          <FaSearch size={40} className="icon" />
          <h2>Verifier Portal</h2>
          <p>Quickly verify the authenticity of academic certificates.</p>
          <Link to="/verifier">
            <button>Enter</button>
          </Link>
        </div>
      </main>

      <footer>
        <p>© 2025 Code Breakers | Powered by Blockchain Technology</p>
        <p className="tagline">Innovation through Blockchain</p>
      </footer>
    </div>
  );
}

// --- Admin Portal ---
function AdminPortal({ certificates, verificationsCount, totalInstitutions }) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [message, setMessage] = useState("");

  const handleIssue = () => {
    if (!id || !name || !course) {
      setMessage("⚠ Please fill all fields");
      return;
    }

    const exists = certificates.some((c) => c.id === id.trim().toUpperCase());
    if (exists) {
      setMessage("Certificate ID already exists!");
      return;
    }

    const newCert = {
      id: id.trim().toUpperCase(),
      name,
      course,
    };
    setMessage(`✅ Certificate issued for ${name}`);
    setId("");
    setName("");
    setCourse("");
  };

  return (
    <div className="page admin">
      <h1>Issuer Dashboard</h1>
      
      <h2>Issue New Certificate</h2>
      <input value={id} onChange={(e) => setId(e.target.value)} placeholder="Certificate hash" />
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Student Name" />
      <input value={course} onChange={(e) => setCourse(e.target.value)} placeholder="Course Name" />
      <button onClick={handleIssue}>Issue Certificate</button>

      {message && <p className="msg">{message}</p>}

      

      <Link className="back-link" to="/">⬅ Back to Home</Link>
    </div>
  );
}

// --- Student Portal ---
function StudentPortal({ certificates, setCertificates }) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [message, setMessage] = useState("");

  const handleIssue = () => {
    if (!id || !name || !course) {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    if (certificates.some((c) => c.id === id.trim().toUpperCase())) {
      setMessage("❌ Certificate ID already exists!");
      return;
    }

    const newCert = {
      id: id.trim().toUpperCase(),
      name,
      course,
    };
    setCertificates([...certificates, newCert]);
    setMessage(`✅ Certificate issued successfully for ${name}`);
    setId("");
    setName("");
    setCourse("");
  };

  return (
    <div className="page Student">
     <h1>My Certificates</h1>
      <p>Welcome, <strong>{user?.email}</strong>. Below are your verified academic certificates:</p>

      {studentCerts.length > 0 ? (
        <ul>
          {studentCerts.map((c, i) => (
            <li key={i}>
              <strong>{c.id}</strong> — {c.name} ({c.course})
            </li>
          ))}
        </ul>
      ) : (
        <p>No certificates found for your account.</p>
      )}
      
      <br />
      <Link to="/">⬅ Back to Home</Link>
    </div>
  );
}

// --- Verifier Portal ---
function VerifierPortal({ certificates, incrementVerifications }) {
  const [certId, setCertId] = useState("");
  const [result, setResult] = useState(null);

  const handleVerify = () => {
    const cert = certificates.find((c) => c.id === certId.trim().toUpperCase());
    if (cert) {
      setResult({ status: "valid", cert });
    } else {
      setResult({ status: "invalid" });
    }
    incrementVerifications();
  };

  return (
    <div className="page verifier">
      <h1>Verifier Portal</h1>
      <p>Enter a certificate ID below to check its authenticity:</p>

      <input type="text" value={certId} onChange={(e) => setCertId(e.target.value)} placeholder="Enter Certificate ID..." />
      <button onClick={handleVerify}>Verify</button>

      {result && (
        <div className="verify-result">
          {result.status === "valid" ? (
            <div className="valid">
              ✅ Certificate Found!
              <p><strong>ID:</strong> {result.cert.id}</p>
              <p><strong>Name:</strong> {result.cert.name}</p>
              <p><strong>Course:</strong> {result.cert.course}</p>
            </div>
          ) : (
            <div className="invalid">❌ Certificate Not Found</div>
          )}
        </div>
      )}

      <br />
      <Link to="/">⬅ Back to Home</Link>
    </div>
  );
}

// --- App Component ---
function App() {
  const [certificates, setCertificates] = useState([
    { id: "CERT123", name: "LEAH ELIJAH", course: "BSc Computer Science" },
    { id: "CERT456", name: "FELIX KARIUKI", course: "MBA Business Admin" },
    { id: "CERT789", name: "IVY BETT", course: "BEng Electrical Eng." },
  ]);

  const [verificationsCount, setVerificationsCount] = useState(0);
  const totalInstitutions = 3;

  const incrementVerifications = () => setVerificationsCount(verificationsCount + 1);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/admin" element={<AdminPortal certificates={certificates} verificationsCount={verificationsCount} totalInstitutions={totalInstitutions} />} />
        <Route path="/student" element={<StudentPortal certificates={certificates} setCertificates={setCertificates} />} />
        <Route path="/verifier" element={<VerifierPortal certificates={certificates} incrementVerifications={incrementVerifications} />} />
      </Routes>
    </Router> );
}

export default App;
