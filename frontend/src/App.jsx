
import { useRef, useState } from "react";
import {
  Scale, LayoutDashboard, MessageSquareText, FileText,
  Search, ShieldCheck, Settings, Bell, ArrowUpRight,
  Clock, FileCheck, Users, ChevronRight, Menu, X,
  Sparkles, Send, BookOpen, FolderOpen, Copy, Download,
  ExternalLink, AlertCircle, CheckCircle2, LoaderCircle,
  Plus, Mic, MicOff, Upload, Image, LogIn, LogOut,
  UserPlus, Eye, EyeOff
} from "lucide-react";

import "./App.css";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

const languages = [
  { value: "hinglish", label: "Hinglish" },
  { value: "hi", label: "Hindi" },
  { value: "en", label: "English" }
];

const officialResources = [
  {
    name: "India Code",
    description: "Official Central Acts and legal provisions.",
    url: "https://www.indiacode.nic.in/"
  },
  {
    name: "Constitution of India",
    description: "Official Constitution and amendments.",
    url: "https://legislative.gov.in/"
  },
  {
    name: "NALSA",
    description: "Free legal aid information.",
    url: "https://nalsa.gov.in/legal-aid/"
  },
  {
    name: "Cyber Crime Portal",
    description: "Report cybercrime incidents.",
    url: "https://cybercrime.gov.in/"
  },
  {
    name: "National Consumer Helpline",
    description: "Consumer grievance assistance.",
    url: "https://consumerhelpline.gov.in/"
  },
  {
    name: "CPGRAMS",
    description: "Central government grievance portal.",
    url: "https://pgportal.gov.in/"
  }
];

const categories = [
  "Education Rights",
  "Consumer Rights",
  "Cyber Crime",
  "Women Rights",
  "Child Rights",
  "Labour & Employment",
  "Property Rights",
  "Family & Marriage",
  "Government Services",
  "Fundamental Rights",
  "Criminal Law",
  "Legal Aid"
];

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "AI Legal Assistant", icon: MessageSquareText },
  { name: "Legal Research", icon: Search },
  { name: "Document Analyzer", icon: FileText },
  { name: "My Complaints", icon: FolderOpen },
  { name: "Find Legal Aid", icon: ShieldCheck }
];

// Safely handles JSON and unexpected HTML responses.
async function readApiResponse(response) {
  const text = await response.text();

  let data;

  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(
      "Server returned an invalid response. Check API URL and backend routes."
    );
  }

  if (!response.ok || data.status === "error") {
    throw new Error(data.message || `Request failed (${response.status}).`);
  }

  return data;
}

function App() {
  const [active, setActive] = useState("Dashboard");
  const [menuOpen, setMenuOpen] = useState(false);

  const [language, setLanguage] = useState("hinglish");
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [draftName, setDraftName] = useState("");
  const [draftAuthority, setDraftAuthority] = useState("");
  const [draftIssue, setDraftIssue] = useState("");
  const [draft, setDraft] = useState("");
  const [draftLoading, setDraftLoading] = useState(false);
  const [draftError, setDraftError] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  // Authentication
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("nyayapath_user")) || null;
    } catch {
      return null;
    }
  });

  const [authMode, setAuthMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authUsername, setAuthUsername] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  // Voice
  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const recognitionRef = useRef(null);

  // Document
  const [selectedFile, setSelectedFile] = useState(null);
  const [documentResult, setDocumentResult] = useState(null);
  const [documentLoading, setDocumentLoading] = useState(false);
  const [documentError, setDocumentError] = useState("");
  const fileInputRef = useRef(null);

  const openPage = (name) => {
    setActive(name);
    setMenuOpen(false);
  };

  // LOGIN / SIGNUP
  const handleAuth = async () => {
    setAuthError("");

    if (!authUsername.trim() || !authPassword.trim()) {
      setAuthError("Username and password are required.");
      return;
    }

    if (authMode === "signup") {
      if (!authName.trim()) {
        setAuthError("Please enter your full name.");
        return;
      }

      if (!authEmail.trim()) {
        setAuthError("Please enter your email address.");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authEmail.trim())) {
        setAuthError("Please enter a valid email address.");
        return;
      }

      if (authPassword.length < 9) {
        setAuthError("Password must contain at least 8 characters.");
        return;
      }
    }

    setAuthLoading(true);

    try {
      const endpoint =
        authMode === "signup"
          ? "/api/auth/register"
          : "/api/auth/login";

      const payload =
        authMode === "signup"
          ? {
              name: authName.trim(),
              username: authUsername.trim(),
              email: authEmail.trim().toLowerCase(),
              password: authPassword
            }
          : {
              username: authUsername.trim(),
              password: authPassword
            };

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await readApiResponse(response);

      if (data.status !== "success") {
        throw new Error(data.message || "Authentication failed.");
      }

      const userData = data.user || {
        name: authName || authUsername,
        username: authUsername,
        email: authEmail
      };

      const session = {
        ...userData,
        token: data.token || ""
      };

      localStorage.setItem("nyayapath_user", JSON.stringify(session));

      setUser(session);
      setAuthPassword("");
      setAuthError("");
    } catch (err) {
      setAuthError(
        err.message || "Unable to connect to authentication server."
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("nyayapath_user");
    setUser(null);
    setAuthMode("login");
    setAuthPassword("");
    setActive("Dashboard");
  };

  // VOICE INPUT
  const handleVoiceInput = () => {
    setVoiceError("");

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError(
        "Voice recognition is not supported. Try Google Chrome."
      );
      return;
    }

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.lang =
      language === "hi"
        ? "hi-IN"
        : "en-IN";

    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onstart = () => setListening(true);

    recognition.onresult = (event) => {
      let transcript = "";

      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript + " ";
      }

      setQuestion(transcript.trim());
    };

    recognition.onerror = (event) => {
      setVoiceError(`Voice input error: ${event.error}`);
      setListening(false);
    };

    recognition.onend = () => setListening(false);

    try {
      recognition.start();
    } catch {
      setVoiceError("Unable to start microphone.");
      setListening(false);
    }
  };

  // LEGAL ISSUE ANALYSIS
  const handleAnalyze = async () => {
    if (!question.trim()) {
      setError("Please describe your legal issue.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/api/classify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(user?.token
            ? { Authorization: `Bearer ${user.token}` }
            : {})
        },
        body: JSON.stringify({
          description: question.trim(),
          language
        })
      });

      const data = await readApiResponse(response);
      setResult(data);
      setDraftIssue(question.trim());
    } catch (err) {
      setError(err.message || "Backend connection failed.");
    } finally {
      setLoading(false);
    }
  };

  // COMPLAINT DRAFT
  const handleGenerateDraft = async () => {
    if (!draftIssue.trim()) {
      setDraftError("Please enter your complaint details.");
      return;
    }

    if (!draftAuthority.trim()) {
      setDraftError("Please enter the authority name.");
      return;
    }

    setDraftLoading(true);
    setDraftError("");
    setDraft("");
    setCopyMessage("");

    try {
      const response = await fetch(`${API_URL}/api/draft`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(user?.token
            ? { Authorization: `Bearer ${user.token}` }
            : {})
        },
        body: JSON.stringify({
          name: draftName,
          issue: draftIssue,
          authority: draftAuthority,
          language
        })
      });

      const data = await readApiResponse(response);
      setDraft(data.draft || data.complaintDraft || "");
    } catch (err) {
      setDraftError(err.message || "Complaint draft generation failed.");
    } finally {
      setDraftLoading(false);
    }
  };

  // DOCUMENT UPLOAD
  const handleFileSelect = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png"
    ];

    if (!allowedTypes.includes(file.type)) {
      setDocumentError("Only PDF, JPG and PNG files are allowed.");
      setSelectedFile(null);
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setDocumentError("File size must be less than 10 MB.");
      setSelectedFile(null);
      return;
    }

    setSelectedFile(file);
    setDocumentResult(null);
    setDocumentError("");
  };

  const handleDocumentAnalyze = async () => {
    if (!selectedFile) {
      setDocumentError("Please select a PDF or image first.");
      return;
    }

    if (!user?.token) {
      setDocumentError("Please login before analyzing a document.");
      return;
    }

    setDocumentLoading(true);
    setDocumentError("");
    setDocumentResult(null);

    try {
      const formData = new FormData();
      formData.append("document", selectedFile);
      formData.append("language", language);

      const response = await fetch(`${API_URL}/api/documents/analyze`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${user.token}`
        },
        body: formData
      });

      const data = await readApiResponse(response);
      setDocumentResult(data);
    } catch (err) {
      setDocumentError(err.message || "Document analysis failed.");
    } finally {
      setDocumentLoading(false);
    }
  };

  const removeSelectedFile = () => {
    setSelectedFile(null);
    setDocumentResult(null);
    setDocumentError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // COPY / DOWNLOAD
  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyMessage("Complaint draft copied successfully.");
    } catch {
      setCopyMessage("Copy failed. Please copy manually.");
    }
  };

  const handleDownloadDraft = () => {
    if (!draft) return;

    const blob = new Blob([draft], {
      type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "NyayaPath_Complaint_Draft.txt";
    link.click();

    URL.revokeObjectURL(url);
  };

  const resetAssistant = () => {
    setQuestion("");
    setResult(null);
    setError("");
    setVoiceError("");
  };

  // COMMON STYLES
  const cardStyle = {
    background: "#ffffff",
    border: "1px solid #e2e8f0",
    borderRadius: "14px",
    padding: "20px",
    marginTop: "18px",
    color: "#1e293b"
  };

  const sectionTitleStyle = {
    fontSize: "17px",
    fontWeight: 700,
    marginBottom: "14px",
    color: "#172554"
  };

  const itemStyle = {
    padding: "13px",
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    marginBottom: "10px"
  };

  const linkStyle = {
    color: "#2563eb",
    textDecoration: "none",
    fontWeight: 600
  };

  const formControlStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "9px",
    marginBottom: "15px",
    fontSize: "14px",
    background: "#ffffff",
    color: "#1e293b",
    boxSizing: "border-box"
  };

  // LOGIN / SIGNUP PAGE
  const renderAuth = () => (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: 20,
        background: "#f5f6fb"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 430,
          background: "#fff",
          borderRadius: 18,
          padding: 30,
          border: "1px solid #e5e7eb",
          boxShadow: "0 15px 45px #17203312"
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 25 }}>
          <div
            className="brand-icon"
            style={{ margin: "auto auto 15px" }}
          >
            <Scale size={28} />
          </div>

          <h2 style={{ color: "#172033" }}>
            NyayaPath <span style={{ color: "#7959c7" }}>AI</span>
          </h2>

          <p style={{ color: "#8993a7", marginTop: 8, fontSize: 13 }}>
            Justice, made accessible.
          </p>
        </div>

        <div style={{ display: "flex", gap: 8, marginBottom: 22 }}>
          <button
            className="primary-button"
            style={{
              flex: 1,
              justifyContent: "center",
              background: authMode === "login" ? "#6449b5" : "#e9e7f2",
              color: authMode === "login" ? "#fff" : "#475569"
            }}
            onClick={() => {
              setAuthMode("login");
              setAuthError("");
            }}
          >
            <LogIn size={16} /> Login
          </button>

          <button
            className="primary-button"
            style={{
              flex: 1,
              justifyContent: "center",
              background: authMode === "signup" ? "#6449b5" : "#e9e7f2",
              color: authMode === "signup" ? "#fff" : "#475569"
            }}
            onClick={() => {
              setAuthMode("signup");
              setAuthError("");
            }}
          >
            <UserPlus size={16} /> Sign Up
          </button>
        </div>

        <h2 style={{ fontSize: 21, marginBottom: 7 }}>
          {authMode === "login" ? "Welcome Back" : "Create Your Account"}
        </h2>

        <p style={{ color: "#8993a7", fontSize: 12, marginBottom: 22 }}>
          {authMode === "login"
            ? "Login to your NyayaPath AI workspace."
            : "Create an account to access your legal workspace."}
        </p>

        {authMode === "signup" && (
          <>
            <label>Full Name</label>
            <input
              style={formControlStyle}
              value={authName}
              onChange={(e) => setAuthName(e.target.value)}
              placeholder="Enter your full name"
              autoComplete="name"
            />

            <label>Email Address</label>
            <input
              type="email"
              style={formControlStyle}
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              placeholder="Enter your email"
              autoComplete="email"
            />
          </>
        )}

        <label>Username</label>
        <input
          style={formControlStyle}
          value={authUsername}
          onChange={(e) => setAuthUsername(e.target.value)}
          placeholder="Enter username"
          autoComplete="username"
        />

        <label>Password</label>
        <div style={{ position: "relative" }}>
          <input
            style={{ ...formControlStyle, paddingRight: 45 }}
            type={showPassword ? "text" : "password"}
            value={authPassword}
            onChange={(e) => setAuthPassword(e.target.value)}
            placeholder="Enter password"
            autoComplete={
              authMode === "login"
                ? "current-password"
                : "new-password"
            }
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            style={{
              position: "absolute",
              right: 12,
              top: 10,
              border: 0,
              background: "transparent",
              color: "#64748b"
            }}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {authError && (
          <p style={{ color: "#dc2626", fontSize: 12, marginBottom: 14 }}>
            <AlertCircle size={14} /> {authError}
          </p>
        )}

        <button
          className="primary-button"
          style={{
            width: "100%",
            justifyContent: "center",
            padding: 14
          }}
          onClick={handleAuth}
          disabled={authLoading}
        >
          {authLoading ? (
            <LoaderCircle size={17} />
          ) : authMode === "login" ? (
            <LogIn size={17} />
          ) : (
            <UserPlus size={17} />
          )}

          {authLoading
            ? "Please wait..."
            : authMode === "login"
            ? "Login"
            : "Create Account"}
        </button>

        <p
          style={{
            textAlign: "center",
            color: "#9aa2b2",
            fontSize: 11,
            marginTop: 20
          }}
        >
          Your legal workspace starts here.
        </p>
      </div>
    </div>
  );

  // DASHBOARD
  const renderDashboard = () => (
    <div className="page-container">
      <section className="welcome-section">
        <div>
          <div className="eyebrow">
            <Sparkles size={14} />
            YOUR DIGITAL LEGAL COMPANION
          </div>

          <h1>
            Justice begins with <span>understanding.</span>
          </h1>

          <p>
            Understand your rights, explore legal options and
            take informed next steps.
          </p>
        </div>

        <div className="welcome-art">
          <Scale size={74} strokeWidth={1.1} />
        </div>
      </section>

      <section className="section-heading">
        <div>
          <h2>Your Overview</h2>
          <p>A snapshot of your legal workspace</p>
        </div>

        <button className="outline-button">
          <Clock size={15} /> Legal Workspace
        </button>
      </section>

      <section className="stats-grid">
        {[
          { title: "AI Legal Assistant", value: "AI", icon: MessageSquareText },
          { title: "Legal Categories", value: "12", icon: FileCheck },
          { title: "Legal Resources", value: "06", icon: BookOpen }
        ].map(({ title, value, icon: Icon }) => (
          <div className="stat-card" key={title}>
            <div className="stat-top">
              <div className="stat-icon"><Icon size={20} /></div>
              <span>Available</span>
            </div>
            <h3>{value}</h3>
            <p>{title}</p>
          </div>
        ))}
      </section>

      <section className="assistant-banner">
        <div className="assistant-symbol"><Scale size={27} /></div>

        <div className="assistant-copy">
          <span>AI-POWERED LEGAL GUIDANCE</span>
          <h2>What legal question can we help you with?</h2>
          <p>Describe your situation in simple words.</p>
        </div>

        <button
          className="primary-button"
          onClick={() => openPage("AI Legal Assistant")}
        >
          Ask NyayaPath AI <ArrowUpRight size={17} />
        </button>
      </section>

      <section className="lower-grid">
        <div className="content-card">
          <div className="card-heading">
            <div>
              <h3>Legal Categories</h3>
              <p>Issues supported by the current database</p>
            </div>
          </div>

          {categories.map((item) => (
            <div className="activity-row" key={item}>
              <div className="activity-icon"><ShieldCheck size={18} /></div>
              <div className="activity-info">
                <strong>{item}</strong>
                <small>Legal issue category</small>
              </div>
              <CheckCircle2 size={17} color="#16a34a" />
            </div>
          ))}
        </div>

        <div className="content-card quick-card">
          <div className="card-heading">
            <div>
              <h3>Quick Access</h3>
              <p>Tools to get you started</p>
            </div>
          </div>

          {[
            ["Ask a legal question", "AI Legal Assistant", MessageSquareText],
            ["Analyze a document", "Document Analyzer", FileText],
            ["Generate complaint", "My Complaints", FileCheck],
            ["Find legal aid", "Find Legal Aid", Users]
          ].map(([title, page, Icon]) => (
            <button key={title} onClick={() => openPage(page)}>
              <Icon />
              <span>
                <strong>{title}</strong>
                <small>Open workspace</small>
              </span>
              <ChevronRight />
            </button>
          ))}
        </div>
      </section>

      <footer>
        © 2026 NyayaPath AI
        <span>Built for accessible legal awareness</span>
      </footer>
    </div>
  );

  // LEGAL RESULT
  const renderLegalResult = () => {
    if (!result) return null;

    return (
      <div style={{ marginTop: 22 }}>
        <div style={cardStyle}>
          <h3 style={sectionTitleStyle}>
            <ShieldCheck size={19} /> Issue Category: {result.category || "Not identified"}
          </h3>
          <p>{result.message}</p>
          {result.confidence && (
            <p style={{ marginTop: 8 }}>
              Match level: {result.confidence}
            </p>
          )}
        </div>

        {result.summary && (
          <div style={cardStyle}>
            <h3 style={sectionTitleStyle}>Understanding Your Situation</h3>
            <p style={{ lineHeight: 1.7 }}>{result.summary}</p>
          </div>
        )}

        {result.answer && (
          <div style={cardStyle}>
            <h3 style={sectionTitleStyle}>AI Legal Guidance</h3>
            <p style={{ lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
              {result.answer}
            </p>
          </div>
        )}

        {result.matchedIssues?.length > 0 && (
          <div style={cardStyle}>
            <h3 style={sectionTitleStyle}>Identified Legal Issues</h3>
            {result.matchedIssues.map((issue, index) => (
              <div style={itemStyle} key={index}>
                {issue.issue || "Identified issue"}
              </div>
            ))}
          </div>
        )}

        <div style={cardStyle}>
          <h3 style={sectionTitleStyle}>Relevant Laws and Legal Framework</h3>
          {result.legalFramework?.length ? (
            result.legalFramework.map((law, index) => (
              <div style={itemStyle} key={index}>
                {typeof law === "string"
                  ? law
                  : law.name || law.title || "Legal provision"}

                {typeof law === "object" && (
                  <>
                    <p>{law.note || law.description || ""}</p>
                    {(law.source || law.url) && (
                      <a
                        href={law.source || law.url}
                        target="_blank"
                        rel="noreferrer"
                        style={linkStyle}
                      >
                        View official source <ExternalLink size={13} />
                      </a>
                    )}
                  </>
                )}
              </div>
            ))
          ) : (
            <p>Applicable legal provisions need further verification.</p>
          )}
        </div>

        {result.actionSteps?.length > 0 && (
          <div style={cardStyle}>
            <h3 style={sectionTitleStyle}>What Action Can You Take?</h3>
            {result.actionSteps.map((step, index) => (
              <div style={itemStyle} key={index}>
                {index + 1}. {step}
              </div>
            ))}
          </div>
        )}

        {result.complaintRoutes?.length > 0 && (
          <div style={cardStyle}>
            <h3 style={sectionTitleStyle}>Complaint Authorities and Portals</h3>
            {result.complaintRoutes.map((route, index) => (
              <div style={itemStyle} key={index}>
                <strong>{route.title || route.name}</strong>
                <p>{route.description || route.purpose}</p>
                {route.url && (
                  <a
                    href={route.url}
                    target="_blank"
                    rel="noreferrer"
                    style={linkStyle}
                  >
                    Visit portal <ExternalLink size={13} />
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

        {result.requiredDetails?.length > 0 && (
          <div style={cardStyle}>
            <h3 style={sectionTitleStyle}>Documents and Details Required</h3>
            {result.requiredDetails.map((detail, index) => (
              <div style={itemStyle} key={index}>{detail}</div>
            ))}
          </div>
        )}

        {result.generalLegalResources?.length > 0 && (
          <div style={cardStyle}>
            <h3 style={sectionTitleStyle}>General Legal Resources</h3>
            {result.generalLegalResources.map((resource, index) => (
              <div style={itemStyle} key={index}>
                <strong>{resource.title || resource.name}</strong>
                <p>{resource.description || resource.purpose}</p>
                {resource.url && (
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noreferrer"
                    style={linkStyle}
                  >
                    Open resource <ExternalLink size={13} />
                  </a>
                )}
              </div>
            ))}
          </div>
        )}

        {result.followUpQuestions?.length > 0 && (
          <div style={cardStyle}>
            <h3 style={sectionTitleStyle}>More Information Required</h3>
            {result.followUpQuestions.map((item, index) => (
              <div style={itemStyle} key={index}>
                {index + 1}. {item}
              </div>
            ))}
          </div>
        )}

        <div
          style={{
            ...cardStyle,
            background: "#fffbeb",
            borderColor: "#fde68a"
          }}
        >
          <p style={{ color: "#92400e", lineHeight: 1.6 }}>
            <AlertCircle size={17} />{" "}
            {result.disclaimer ||
              "This is general legal information, not professional legal advice."}
          </p>
          <p style={{ marginTop: 8, color: "#92400e", fontSize: 13 }}>
            Verify the applicable law, facts and jurisdiction before submitting a complaint.
          </p>
        </div>

        <button
          className="primary-button"
          style={{ marginTop: 18 }}
          onClick={() => {
            setDraftIssue(question);
            openPage("My Complaints");
          }}
        >
          Generate Complaint Draft <ArrowUpRight size={17} />
        </button>
      </div>
    );
  };

  // AI ASSISTANT
  const renderAssistant = () => (
    <div className="chat-panel">
      <div className="chat-intro">
        <div className="assistant-symbol"><Scale size={27} /></div>
        <h2>How can I help you today?</h2>
        <p>Describe your legal concern in Hindi, English or Hinglish.</p>
      </div>

      <label style={{ display: "block", marginBottom: 7, fontWeight: 600 }}>
        Select Language
      </label>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        style={{ ...formControlStyle, maxWidth: 240 }}
      >
        {languages.map((item) => (
          <option key={item.value} value={item.value}>{item.label}</option>
        ))}
      </select>

      <div className="chat-input">
        <input
          value={question}
          onChange={(e) => {
            setQuestion(e.target.value);
            setError("");
            setResult(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAnalyze();
          }}
          placeholder="Describe your legal issue..."
        />

        <button
          type="button"
          onClick={handleVoiceInput}
          title="Speak your question"
          style={{ background: listening ? "#dc2626" : "#64748b" }}
        >
          {listening ? <MicOff size={18} /> : <Mic size={18} />}
        </button>

        <button
          onClick={handleAnalyze}
          disabled={!question.trim() || loading}
        >
          {loading ? <LoaderCircle size={18} /> : <Send size={18} />}
        </button>
      </div>

      {listening && (
        <p style={{ color: "#dc2626", marginTop: 12 }}>
          <Mic size={16} /> Listening... Speak now.
        </p>
      )}

      {voiceError && (
        <p style={{ color: "#dc2626", marginTop: 10 }}>{voiceError}</p>
      )}

      {error && (
        <div
          style={{
            marginTop: 18,
            padding: 14,
            borderRadius: 10,
            background: "#fff1f2",
            color: "#be123c"
          }}
        >
          <AlertCircle size={17} /> {error}
        </div>
      )}

      {loading && (
        <p style={{ marginTop: 18, color: "#64748b" }}>
          Analyzing your legal issue...
        </p>
      )}

      {result && renderLegalResult()}

      <button
        onClick={resetAssistant}
        style={{
          marginTop: 20,
          padding: "9px 14px",
          border: "1px solid #cbd5e1",
          borderRadius: 8
        }}
      >
        <Plus size={15} /> New Question
      </button>

      <small className="disclaimer">
        NyayaPath AI provides preliminary legal information. It does not replace advice from a qualified lawyer.
      </small>
    </div>
  );

  // DOCUMENT ANALYZER
  const renderDocumentAnalyzer = () => (
    <div className="content-card" style={{ padding: 24 }}>
      <div className="card-heading">
        <div>
          <h3>AI Document Analyzer</h3>
          <p>Upload a legal PDF or image for analysis.</p>
        </div>
        <FileText size={27} />
      </div>

      <div
        onClick={() => fileInputRef.current?.click()}
        style={{
          border: "2px dashed #a78bfa",
          background: "#faf8ff",
          borderRadius: 14,
          padding: "38px 18px",
          textAlign: "center",
          cursor: "pointer",
          marginTop: 20
        }}
      >
        <Upload size={38} color="#7959c7" />
        <h3 style={{ marginTop: 14 }}>Upload PDF or Image</h3>
        <p style={{ color: "#8993a7", fontSize: 12, marginTop: 8 }}>
          Click here to select a PDF, JPG or PNG file
        </p>
        <p style={{ color: "#8993a7", fontSize: 11, marginTop: 7 }}>
          Maximum file size: 10 MB
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
          onChange={handleFileSelect}
          style={{ display: "none" }}
        />
      </div>

      {selectedFile && (
        <div
          style={{
            ...itemStyle,
            marginTop: 18,
            display: "flex",
            alignItems: "center",
            gap: 12
          }}
        >
          {selectedFile.type === "application/pdf"
            ? <FileText size={28} color="#7959c7" />
            : <Image size={28} color="#7959c7" />}

          <div style={{ flex: 1, minWidth: 0 }}>
            <strong style={{ display: "block", overflowWrap: "anywhere" }}>
              {selectedFile.name}
            </strong>
            <small style={{ color: "#8993a7" }}>
              {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
            </small>
          </div>

          <button
            onClick={removeSelectedFile}
            style={{
              border: 0,
              background: "transparent",
              color: "#dc2626"
            }}
          >
            <X size={20} />
          </button>
        </div>
      )}

      <label style={{ display: "block", marginTop: 18, marginBottom: 7 }}>
        Analysis Language
      </label>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        style={formControlStyle}
      >
        {languages.map((item) => (
          <option key={item.value} value={item.value}>{item.label}</option>
        ))}
      </select>

      {documentError && (
        <p style={{ color: "#dc2626", marginBottom: 12 }}>
          {documentError}
        </p>
      )}

      <button
        className="primary-button"
        onClick={handleDocumentAnalyze}
        disabled={!selectedFile || documentLoading}
      >
        {documentLoading ? <LoaderCircle size={18} /> : <Sparkles size={18} />}
        {documentLoading ? "Analyzing Document..." : "Analyze Document"}
      </button>

      {documentResult && (
        <div style={cardStyle}>
          <h3 style={sectionTitleStyle}>Document Analysis Result</h3>

          {documentResult.fileName && (
            <p><strong>File:</strong> {documentResult.fileName}</p>
          )}

          {documentResult.summary && (
            <div style={itemStyle}>
              <h4>Document Summary</h4>
              <p style={{ whiteSpace: "pre-wrap", marginTop: 8 }}>
                {documentResult.summary}
              </p>
            </div>
          )}

          {documentResult.articles?.length > 0 && (
            <div style={itemStyle}>
              <h4>Relevant Articles / Sections</h4>
              {documentResult.articles.map((article, index) => (
                <p key={index} style={{ marginTop: 8 }}>
                  {typeof article === "string"
                    ? article
                    : article.name || article.section || article.description}
                </p>
              ))}
            </div>
          )}

          {documentResult.keyPoints?.length > 0 && (
            <div style={itemStyle}>
              <h4>Important Points</h4>
              {documentResult.keyPoints.map((point, index) => (
                <p key={index} style={{ marginTop: 8 }}>• {point}</p>
              ))}
            </div>
          )}

          {documentResult.actionSteps?.length > 0 && (
            <div style={itemStyle}>
              <h4>Suggested Next Steps</h4>
              {documentResult.actionSteps.map((step, index) => (
                <p key={index} style={{ marginTop: 8 }}>
                  {index + 1}. {step}
                </p>
              ))}
            </div>
          )}

          {documentResult.answer && (
            <p style={{ whiteSpace: "pre-wrap", lineHeight: 1.7 }}>
              {documentResult.answer}
            </p>
          )}

          {documentResult.disclaimer && (
            <p style={{ color: "#92400e", marginTop: 14 }}>
              {documentResult.disclaimer}
            </p>
          )}
        </div>
      )}

      <p className="disclaimer">
        Uploaded documents are processed by the backend. Review extracted information and legal references before relying on them.
      </p>
    </div>
  );

  // COMPLAINT GENERATOR
  const renderComplaints = () => (
    <div className="content-card" style={{ padding: 22 }}>
      <div className="card-heading">
        <div>
          <h3>Complaint Draft Generator</h3>
          <p>Create an editable complaint using your issue details.</p>
        </div>
        <FileText size={25} />
      </div>

      <div style={{ marginTop: 20 }}>
        <label>Select Language</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={formControlStyle}
        >
          {languages.map((item) => (
            <option key={item.value} value={item.value}>{item.label}</option>
          ))}
        </select>

        <label>Your Name</label>
        <input
          value={draftName}
          onChange={(e) => setDraftName(e.target.value)}
          placeholder="Enter your name"
          style={formControlStyle}
        />

        <label>Complaint Authority</label>
        <input
          value={draftAuthority}
          onChange={(e) => setDraftAuthority(e.target.value)}
          placeholder="Example: District Consumer Commission"
          style={formControlStyle}
        />

        <label>Complaint Details</label>
        <textarea
          value={draftIssue}
          onChange={(e) => setDraftIssue(e.target.value)}
          placeholder="Describe your complaint..."
          rows={5}
          style={{ ...formControlStyle, resize: "vertical" }}
        />

        {draftError && (
          <p style={{ color: "#dc2626" }}>{draftError}</p>
        )}

        <button
          className="primary-button"
          onClick={handleGenerateDraft}
          disabled={draftLoading}
        >
          {draftLoading ? <LoaderCircle size={17} /> : <FileCheck size={17} />}
          Generate Complaint
        </button>
      </div>

      {draft && (
        <div style={cardStyle}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              flexWrap: "wrap"
            }}
          >
            <h3 style={sectionTitleStyle}>Generated Complaint</h3>
            <div style={{ display: "flex", gap: 8 }}>
              <button className="outline-button" onClick={handleCopyDraft}>
                <Copy size={15} /> Copy
              </button>
              <button className="outline-button" onClick={handleDownloadDraft}>
                <Download size={15} /> Download
              </button>
            </div>
          </div>

          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            rows={17}
            style={{
              ...formControlStyle,
              fontFamily: "monospace",
              lineHeight: 1.7
            }}
          />

          {copyMessage && (
            <p style={{ color: "#15803d" }}>{copyMessage}</p>
          )}
        </div>
      )}
    </div>
  );

  // LEGAL RESEARCH
  const renderResearch = () => (
    <div className="content-card" style={{ padding: 22 }}>
      <div className="card-heading">
        <div>
          <h3>Legal Research</h3>
          <p>Explore official Indian legal information sources.</p>
        </div>
        <BookOpen size={25} />
      </div>

      <div style={{ marginTop: 18 }}>
        {officialResources.map((resource) => (
          <div style={itemStyle} key={resource.name}>
            <h4>{resource.name}</h4>
            <p style={{ margin: "7px 0" }}>{resource.description}</p>
            <a
              href={resource.url}
              target="_blank"
              rel="noreferrer"
              style={linkStyle}
            >
              Visit official website <ExternalLink size={14} />
            </a>
          </div>
        ))}
      </div>
    </div>
  );

  // LEGAL AID
  const renderLegalAid = () => (
    <div className="content-card" style={{ padding: 22 }}>
      <div className="card-heading">
        <div>
          <h3>Find Legal Aid</h3>
          <p>Explore legal assistance and support options.</p>
        </div>
        <ShieldCheck size={25} />
      </div>

      <div style={{ marginTop: 18 }}>
        <div style={itemStyle}>
          <h4>National Legal Services Authority (NALSA)</h4>
          <p>
            Information about free legal services and eligibility under the Legal Services Authorities Act, 1987.
          </p>
          <a
            href="https://nalsa.gov.in/"
            target="_blank"
            rel="noreferrer"
            style={linkStyle}
          >
            Visit NALSA <ExternalLink size={14} />
          </a>
        </div>

        <div style={itemStyle}>
          <h4>District Legal Services Authority (DLSA)</h4>
          <p>
            Contact your district legal services authority for local legal aid information.
          </p>
          <a
            href="https://nalsa.gov.in/"
            target="_blank"
            rel="noreferrer"
            style={linkStyle}
          >
            Find legal aid information <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );

  // MAIN APP
  if (!user) return renderAuth();

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Scale size={25} /></div>
          <div>
            <h2>NyayaPath<span> AI</span></h2>
            <small>JUSTICE, MADE ACCESSIBLE</small>
          </div>
          <button
            className="mobile-close"
            onClick={() => setMenuOpen(false)}
          >
            <X />
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav>
          {navigation.map(({ name, icon: Icon }) => (
            <button
              key={name}
              className={`nav-item ${active === name ? "active" : ""}`}
              onClick={() => openPage(name)}
            >
              <Icon size={19} />
              <span>{name}</span>
              {active === name && <span className="active-dot" />}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><ShieldCheck size={20} /></div>
            <h4>Need legal support?</h4>
            <p>Explore legal resources and assistance options.</p>
            <button onClick={() => openPage("Find Legal Aid")}>
              Explore resources <ArrowUpRight size={14} />
            </button>
          </div>

          <button
            className="nav-item settings"
            onClick={() => openPage("Legal Research")}
          >
            <Settings size={19} /> Legal Resources
          </button>

          <div className="profile">
            <div className="avatar">
              {(user.name || user.username || "U").charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <strong>{user.name || user.username}</strong>
              <small>@{user.username || "user"}</small>
            </div>
            <button
              onClick={handleLogout}
              title="Logout"
              style={{
                border: 0,
                background: "transparent",
                color: "#fff"
              }}
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <div
          className="overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="main-content">
        <header className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMenuOpen(true)}
          >
            <Menu />
          </button>

          <div className="breadcrumb">
            Workspace <ChevronRight size={14} />
            <strong>{active}</strong>
          </div>

          <div className="top-actions">
            <span className="secure-label">
              <ShieldCheck size={15} /> Secure Workspace
            </span>
            <button className="notification">
              <Bell size={19} />
            </button>
            <div className="top-avatar">
              {(user.name || user.username || "U").charAt(0).toUpperCase()}
            </div>
          </div>
        </header>

        {active === "Dashboard" && renderDashboard()}

        {active === "AI Legal Assistant" && (
          <div className="page-container subpage">
            <div className="eyebrow">
              <Sparkles size={14} /> NYAYAPATH AI WORKSPACE
            </div>
            <h1>AI Legal Assistant</h1>
            <p className="subpage-description">
              Describe your legal issue and explore possible rights, laws and complaint options.
            </p>
            {renderAssistant()}
          </div>
        )}

        {active === "Legal Research" && (
          <div className="page-container subpage">
            <div className="eyebrow">
              <BookOpen size={14} /> OFFICIAL LEGAL INFORMATION
            </div>
            <h1>Legal Research</h1>
            <p className="subpage-description">
              Access official legal sources and government portals.
            </p>
            {renderResearch()}
          </div>
        )}

        {active === "My Complaints" && (
          <div className="page-container subpage">
            <div className="eyebrow">
              <FileCheck size={14} /> COMPLAINT WORKSPACE
            </div>
            <h1>My Complaints</h1>
            <p className="subpage-description">
              Generate, edit, copy and download a complaint draft.
            </p>
            {renderComplaints()}
          </div>
        )}

        {active === "Find Legal Aid" && (
          <div className="page-container subpage">
            <div className="eyebrow">
              <ShieldCheck size={14} /> LEGAL SUPPORT
            </div>
            <h1>Find Legal Aid</h1>
            <p className="subpage-description">
              Explore official legal aid services.
            </p>
            {renderLegalAid()}
          </div>
        )}

        {active === "Document Analyzer" && (
          <div className="page-container subpage">
            <div className="eyebrow">
              <FileText size={14} /> DOCUMENT WORKSPACE
            </div>
            <h1>Document Analyzer</h1>
            <p className="subpage-description">
              Upload a legal PDF or image and understand its contents.
            </p>
            {renderDocumentAnalyzer()}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
