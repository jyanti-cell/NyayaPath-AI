import { useEffect, useRef, useState } from "react";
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

const categoryDetails = {
  "Education Rights": {
    description: "School and college admission, fee disputes, scholarships, discrimination and access to education.",
    points: ["Keep admission letters, fee receipts, emails and written notices.", "Raise the issue with the institution in writing first.", "For applicable matters, check the UGC, university and state education grievance channels."],
    url: "https://www.ugc.gov.in/"
  },
  "Consumer Rights": {
    description: "Defective products, poor services, misleading advertisements, refunds and unfair trade practices.",
    points: ["Keep invoices, order details, warranty and communication records.", "Contact the seller or service provider in writing.", "Check the National Consumer Helpline before choosing a formal complaint route."],
    url: "https://consumerhelpline.gov.in/"
  },
  "Cyber Crime": {
    description: "Online fraud, impersonation, cyberstalking, account compromise and other online offences.",
    points: ["Preserve transaction references, screenshots and relevant messages.", "Contact your bank immediately for a suspected financial fraud.", "Use the official National Cyber Crime Reporting Portal."],
    url: "https://cybercrime.gov.in/"
  },
  "Women Rights": {
    description: "Information about equality, safety, workplace rights and support services for women.",
    points: ["Keep relevant records and dates where safe to do so.", "For workplace matters, check the applicable Internal Committee process.", "Use official support and legal-aid services for guidance."],
    url: "https://nalsa.gov.in/"
  },
  "Child Rights": {
    description: "Child protection, education, safety and rights under applicable Indian laws.",
    points: ["A child's safety and best interests should guide decisions.", "For urgent protection concerns, contact the appropriate child-protection authority.", "Check official child-rights information and support channels."],
    url: "https://ncpcr.gov.in/"
  },
  "Labour & Employment": {
    description: "Wages, employment conditions, workplace disputes and related labour protections.",
    points: ["Keep appointment letters, payslips, attendance and written communication.", "Identify the employer, workplace location and nature of the dispute.", "Check the relevant state or central labour department."],
    url: "https://labour.gov.in/"
  },
  "Property Rights": {
    description: "General information about ownership, tenancy, property documents and disputes.",
    points: ["Keep registered deeds, agreements, receipts and relevant property records.", "Property rules can vary by state and by the type of property.", "Verify records through the relevant state registration or land-record portal."],
    url: "https://www.indiacode.nic.in/"
  },
  "Family & Marriage": {
    description: "General information about marriage, maintenance, family disputes and related legal processes.",
    points: ["Applicable law can depend on personal law and the facts.", "Keep relevant certificates, orders and written records.", "Seek qualified legal assistance before taking formal steps."],
    url: "https://nalsa.gov.in/"
  },
  "Government Services": {
    description: "Public-service delays, certificates, government benefits and grievance processes.",
    points: ["Keep application numbers, acknowledgements and dates.", "Use the department's official grievance process first where appropriate.", "For eligible central-government grievances, check CPGRAMS."],
    url: "https://pgportal.gov.in/"
  },
  "Fundamental Rights": {
    description: "Constitutional protections including equality, freedoms, life and personal liberty, and constitutional remedies.",
    points: ["Fundamental Rights are primarily contained in Part III of the Constitution.", "The scope of a right depends on the text of the Constitution and judicial interpretation.", "Article 32 provides a constitutional remedy before the Supreme Court for enforcement of Fundamental Rights."],
    url: "https://legislative.gov.in/constitution-of-india/"
  },
  "Criminal Law": {
    description: "General information about criminal complaints, police processes and legal protections.",
    points: ["Record dates and preserve relevant documents or communications.", "For immediate danger, contact local emergency services or police.", "Criminal procedure and applicable provisions depend on the facts and current law."],
    url: "https://www.indiacode.nic.in/"
  },
  "Legal Aid": {
    description: "Information about free legal services and access to legal assistance in India.",
    points: ["NALSA and State/District Legal Services Authorities provide legal-services information.", "Eligibility for free legal services is governed by the applicable law.", "Contact the relevant District Legal Services Authority for local guidance."],
    url: "https://nalsa.gov.in/legal-aid/"
  }
};

const constitutionSections = [
  { part: "Preamble", title: "The Preamble", summary: "Introduces the Constitution's guiding ideals: justice, liberty, equality and fraternity. It describes India as a sovereign, socialist, secular, democratic republic.", note: "Read the official text for the authoritative wording." },
  { part: "Part III", title: "Article 14 — Equality before law", summary: "Guarantees equality before the law and equal protection of the laws within the territory of India." },
  { part: "Part III", title: "Article 19 — Protection of certain freedoms", summary: "Protects specified freedoms for citizens, subject to the reasonable restrictions permitted by the Constitution." },
  { part: "Part III", title: "Article 21 — Life and personal liberty", summary: "States that no person shall be deprived of life or personal liberty except according to procedure established by law." },
  { part: "Part III", title: "Article 21A — Right to education", summary: "Provides free and compulsory education for children aged six to fourteen years, in the manner determined by law." },
  { part: "Part III", title: "Article 32 — Constitutional remedies", summary: "Provides the right to move the Supreme Court for enforcement of Fundamental Rights." },
  { part: "Part IVA", title: "Article 51A — Fundamental Duties", summary: "Lists duties of citizens, including respecting the Constitution and its ideals, institutions, the National Flag and the National Anthem." }
];

const navigation = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "AI Legal Assistant", icon: MessageSquareText },
  { name: "Legal Research", icon: Search },
  { name: "Document Analyzer", icon: FileText },
  { name: "My Complaints", icon: FolderOpen },
  { name: "Find Legal Aid", icon: ShieldCheck },
  { name: "Constitution Library", icon: BookOpen }
];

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
  const [globalSearch, setGlobalSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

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

  const [complaints, setComplaints] = useState([]);
  const [complaintLoading, setComplaintLoading] = useState(false);
  const [complaintSaving, setComplaintSaving] = useState(false);
  const [complaintMessage, setComplaintMessage] = useState("");
  const [editingComplaintId, setEditingComplaintId] = useState(null);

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

  const [listening, setListening] = useState(false);
  const [voiceError, setVoiceError] = useState("");
  const recognitionRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [documentResult, setDocumentResult] = useState(null);
  const [documentLoading, setDocumentLoading] = useState(false);
  const [documentError, setDocumentError] = useState("");
  const fileInputRef = useRef(null);

  const openPage = (name) => {
    setActive(name);
    setMenuOpen(false);
    setGlobalSearch("");
    setNotificationOpen(false);
    setProfileOpen(false);
  };

  const openCategory = (name) => {
    setSelectedCategory(name);
    openPage("Legal Category");
  };

  const matchingCategories = categories.filter((name) =>
    name.toLowerCase().includes(globalSearch.trim().toLowerCase())
  );

  const matchingResources = officialResources.filter((resource) =>
    `${resource.name} ${resource.description}`.toLowerCase().includes(globalSearch.trim().toLowerCase())
  );

  const matchingConstitutionSections = constitutionSections.filter((section) =>
    `${section.part} ${section.title} ${section.summary}`.toLowerCase().includes(globalSearch.trim().toLowerCase())
  );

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

      if (authPassword.length < 8) {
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

    recognition.lang = language === "hi" ? "hi-IN" : "en-IN";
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
          ...(user?.token ? { Authorization: `Bearer ${user.token}` } : {})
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

  // COMPLAINT DRAFT GENERATION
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
          ...(user?.token ? { Authorization: `Bearer ${user.token}` } : {})
        },
        body: JSON.stringify({
          name: draftName,
          issue: draftIssue,
          authority: draftAuthority,
          language
        })
      });

      const data = await readApiResponse(response);
      const generatedDraft = data.draft || data.complaintDraft || "";

      if (!generatedDraft) {
        throw new Error("The server did not return a complaint draft.");
      }

      setDraft(generatedDraft);

      if (user?.token) {
        try {
          const saveResponse = await fetch(`${API_URL}/api/complaints`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${user.token}`
            },
            body: JSON.stringify({
              title: draftAuthority.trim() || "New Complaint Draft",
              issue: draftIssue,
              authority: draftAuthority,
              draft: generatedDraft,
              language
            })
          });

          const savedData = await readApiResponse(saveResponse);
          setComplaints((previous) => [savedData.complaint, ...previous]);
          setComplaintMessage("Generated complaint saved to your history.");
        } catch (saveError) {
          setComplaintMessage(
            `Draft generated, but auto-save failed: ${saveError.message}`
          );
        }
      } else {
        setComplaintMessage("Draft generated. Login to save it to your history.");
      }
    } catch (err) {
      setDraftError(err.message || "Complaint draft generation failed.");
    } finally {
      setDraftLoading(false);
    }
  };

  // COMPLAINT HISTORY
  const loadComplaints = async () => {
    if (!user?.token) {
      setComplaints([]);
      return;
    }

    setComplaintLoading(true);
    setComplaintMessage("");

    try {
      const response = await fetch(`${API_URL}/api/complaints`, {
        headers: { Authorization: `Bearer ${user.token}` }
      });

      const data = await readApiResponse(response);
      setComplaints(Array.isArray(data.complaints) ? data.complaints : []);
    } catch (err) {
      setComplaintMessage(err.message || "Could not load complaint history.");
    } finally {
      setComplaintLoading(false);
    }
  };

  const saveCurrentComplaint = async () => {
    if (!user?.token) {
      setComplaintMessage("Please login to save complaints.");
      return;
    }

    if (!draft.trim()) {
      setComplaintMessage("Generate or enter a complaint draft first.");
      return;
    }

    setComplaintSaving(true);
    setComplaintMessage("");

    try {
      const response = await fetch(`${API_URL}/api/complaints`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({
          title: draftAuthority.trim() || "Saved Complaint Draft",
          issue: draftIssue,
          authority: draftAuthority,
          draft,
          language
        })
      });

      const data = await readApiResponse(response);
      setComplaints((previous) => [data.complaint, ...previous]);
      setComplaintMessage("Complaint saved successfully.");
    } catch (err) {
      setComplaintMessage(err.message || "Could not save complaint.");
    } finally {
      setComplaintSaving(false);
    }
  };

  const updateSavedComplaint = async (id) => {
    if (!user?.token) return;

    try {
      const response = await fetch(`${API_URL}/api/complaints/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`
        },
        body: JSON.stringify({
          title: draftAuthority.trim() || "Saved Complaint Draft",
          issue: draftIssue,
          authority: draftAuthority,
          draft,
          language
        })
      });

      const data = await readApiResponse(response);

      setComplaints((previous) =>
        previous.map((item) => item._id === id ? data.complaint : item)
      );

      setEditingComplaintId(null);
      setComplaintMessage("Complaint updated successfully.");
    } catch (err) {
      setComplaintMessage(err.message || "Could not update complaint.");
    }
  };

  const deleteSavedComplaint = async (id) => {
    if (!user?.token || !window.confirm("Delete this saved complaint?")) {
      return;
    }

    try {
      const response = await fetch(`${API_URL}/api/complaints/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${user.token}` }
      });

      await readApiResponse(response);

      setComplaints((previous) =>
        previous.filter((item) => item._id !== id)
      );

      if (editingComplaintId === id) {
        setEditingComplaintId(null);
      }

      setComplaintMessage("Complaint deleted successfully.");
    } catch (err) {
      setComplaintMessage(err.message || "Could not delete complaint.");
    }
  };

  useEffect(() => {
    if (user?.token) loadComplaints();
    else setComplaints([]);
  }, [user?.token]);

  // DOCUMENT UPLOAD
  const handleFileSelect = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/webp"
    ];

    if (!allowedTypes.includes(file.type)) {
      setDocumentError("Only PDF, JPG, PNG and WEBP files are allowed.");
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
    border: "1px solid #e2e8f0",
    borderRadius: "10px",
    marginTop: "10px",
    background: "#ffffff"
  };

  const formControlStyle = {
    width: "100%",
    padding: "11px 12px",
    border: "1px solid #cbd5e1",
    borderRadius: "9px",
    marginTop: "7px",
    marginBottom: "15px",
    fontSize: "14px",
    color: "#1e293b",
    background: "#ffffff"
  };

  const linkStyle = {
    color: "#6549b7",
    textDecoration: "none",
    fontWeight: 600,
    fontSize: "13px"
  };

  // LOGIN / SIGNUP PAGE
  const renderAuth = () => (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <Scale size={30} />
        </div>

        <h1>NyayaPath <span>AI</span></h1>
        <p className="auth-subtitle">
          Justice, made accessible.
        </p>

        <div className="auth-tabs">
          <button
            className={authMode === "login" ? "active" : ""}
            onClick={() => {
              setAuthMode("login");
              setAuthError("");
            }}
          >
            Login
          </button>

          <button
            className={authMode === "signup" ? "active" : ""}
            onClick={() => {
              setAuthMode("signup");
              setAuthError("");
            }}
          >
            Sign Up
          </button>
        </div>

        {authMode === "signup" && (
          <>
            <label>Full Name</label>
            <input
              value={authName}
              onChange={(e) => setAuthName(e.target.value)}
              placeholder="Enter your full name"
            />

            <label>Email Address</label>
            <input
              type="email"
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </>
        )}

        <label>Username</label>
        <input
          value={authUsername}
          onChange={(e) => setAuthUsername(e.target.value)}
          placeholder="Enter username"
        />

        <label>Password</label>
        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            value={authPassword}
            onChange={(e) => setAuthPassword(e.target.value)}
            placeholder="Enter password"
          />

          <button onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>

        {authError && <p className="error-text">{authError}</p>}

        <button
          className="primary-button auth-submit"
          onClick={handleAuth}
          disabled={authLoading}
        >
          {authLoading ? <LoaderCircle size={17} /> : <LogIn size={17} />}
          {authLoading ? "Please wait..." : authMode === "login" ? "Login" : "Create Account"}
        </button>
      </div>
    </div>
  );

  // DASHBOARD
  const renderDashboard = () => (
    <div className="page-container">
      <section className="welcome-section">
        <div>
          <div className="eyebrow">
            <Sparkles size={14} /> YOUR DIGITAL LEGAL COMPANION
          </div>

          <h1>
            Justice begins with <span>understanding.</span>
          </h1>

          <p>
            Understand your rights, explore legal options and take informed next steps.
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

        <button
          className="outline-button"
          onClick={() => openPage("Constitution Library")}
        >
          <BookOpen size={15} /> Constitution Library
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
            <button
              className="activity-row"
              key={item}
              onClick={() => openCategory(item)}
            >
              <div className="activity-icon"><ShieldCheck size={18} /></div>
              <div className="activity-info">
                <strong>{item}</strong>
                <small>Open rights guide and official sources</small>
              </div>
              <ChevronRight size={17} />
            </button>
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
            Issue Category: {result.category || "Not identified"}
          </h3>
          <p>{result.description || result.categoryDescription || ""}</p>
        </div>

        {result.summary && (
          <div style={cardStyle}>
            <h3 style={sectionTitleStyle}>Understanding Your Situation</h3>
            <p style={{ lineHeight: 1.7 }}>{result.summary}</p>
          </div>
        )}

        {(result.answer || result.guidance) && (
          <div style={cardStyle}>
            <h3 style={sectionTitleStyle}>AI Legal Guidance</h3>
            <p style={{ lineHeight: 1.8, whiteSpace: "pre-wrap" }}>
              {result.answer || result.guidance}
            </p>
          </div>
        )}

        {result.matchedIssues?.length > 0 && (
          <div style={cardStyle}>
            <h3 style={sectionTitleStyle}>Identified Legal Issues</h3>
            {result.matchedIssues.map((issue, index) => (
              <div style={itemStyle} key={index}>
                {typeof issue === "string" ? issue : issue.issue || issue.title}
              </div>
            ))}
          </div>
        )}

        <div style={cardStyle}>
          <h3 style={sectionTitleStyle}>Relevant Laws and Legal Framework</h3>
          {result.legalFramework?.length ? (
            result.legalFramework.map((law, index) => (
              <div style={itemStyle} key={index}>
                {typeof law === "string" ? law : law.name || law.title}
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
                  <a href={route.url} target="_blank" rel="noreferrer" style={linkStyle}>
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

        {result.followUpQuestions?.length > 0 && (
          <div style={cardStyle}>
            <h3 style={sectionTitleStyle}>More Information Required</h3>
            {result.followUpQuestions.map((item, index) => (
              <div style={itemStyle} key={index}>{index + 1}. {item}</div>
            ))}
          </div>
        )}

        <div style={{ ...cardStyle, background: "#fffbeb", borderColor: "#fde68a" }}>
          <p style={{ color: "#92400e", lineHeight: 1.6 }}>
            <AlertCircle size={16} />{" "}
            {result.disclaimer ||
              "This is general legal information, not professional legal advice."}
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

      <label>Select Language</label>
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
        >
          {listening ? <MicOff size={18} /> : <Mic size={18} />}
        </button>

        <button onClick={handleAnalyze} disabled={!question.trim() || loading}>
          {loading ? <LoaderCircle size={18} /> : <Send size={18} />}
        </button>
      </div>

      {listening && <p style={{ color: "#dc2626" }}>Listening...</p>}
      {voiceError && <p className="error-text">{voiceError}</p>}
      {error && <p className="error-text">{error}</p>}
      {loading && <p>Analyzing your legal issue...</p>}

      {result && renderLegalResult()}

      <button className="outline-button" onClick={resetAssistant}>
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
        role="button"
        tabIndex={0}
        onClick={() => fileInputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            fileInputRef.current?.click();
          }
        }}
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
          PDF, JPG, PNG or WEBP — maximum 10 MB
        </p>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp"
        onChange={handleFileSelect}
        style={{ display: "none" }}
      />

      {selectedFile && (
        <div style={{ ...itemStyle, display: "flex", alignItems: "center", gap: 12 }}>
          {selectedFile.type === "application/pdf"
            ? <FileText size={27} />
            : <Image size={27} />}

          <div style={{ flex: 1, minWidth: 0 }}>
            <strong style={{ overflowWrap: "anywhere" }}>{selectedFile.name}</strong>
            <small style={{ display: "block", color: "#8993a7" }}>
              {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
            </small>
          </div>

          <button onClick={removeSelectedFile}><X size={19} /></button>
        </div>
      )}

      <label>Analysis Language</label>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        style={formControlStyle}
      >
        {languages.map((item) => (
          <option key={item.value} value={item.value}>{item.label}</option>
        ))}
      </select>

      {documentError && <p className="error-text">{documentError}</p>}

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
    </div>
  );

  // COMPLAINT GENERATOR AND HISTORY
  const renderComplaints = () => (
    <div className="content-card" style={{ padding: 22 }}>
      <div className="card-heading">
        <div>
          <h3>Complaint Draft Generator</h3>
          <p>Create and manage your complaint drafts.</p>
        </div>
        <FileText size={25} />
      </div>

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

      {draftError && <p className="error-text">{draftError}</p>}

      <button
        className="primary-button"
        onClick={handleGenerateDraft}
        disabled={draftLoading}
      >
        {draftLoading ? <LoaderCircle size={17} /> : <FileCheck size={17} />}
        {draftLoading ? "Generating..." : "Generate Complaint"}
      </button>

      {draft && (
        <div style={cardStyle}>
          <div className="card-heading">
            <h3 style={sectionTitleStyle}>Generated Complaint</h3>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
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
            rows={16}
            style={{
              ...formControlStyle,
              fontFamily: "monospace",
              lineHeight: 1.7
            }}
          />

          {copyMessage && <p>{copyMessage}</p>}

          <button
            className="primary-button"
            onClick={saveCurrentComplaint}
            disabled={complaintSaving}
          >
            {complaintSaving ? <LoaderCircle size={16} /> : <Plus size={16} />}
            {complaintSaving ? "Saving..." : "Save Complaint"}
          </button>

          {editingComplaintId && (
            <button
              className="outline-button"
              style={{ marginLeft: 8 }}
              onClick={() => updateSavedComplaint(editingComplaintId)}
            >
              Save Changes
            </button>
          )}
        </div>
      )}

      <div style={cardStyle}>
        <div className="card-heading">
          <div>
            <h3 style={sectionTitleStyle}>Saved Complaint History</h3>
            <p>Your saved complaint drafts</p>
          </div>

          <button
            className="outline-button"
            onClick={loadComplaints}
            disabled={complaintLoading}
          >
            {complaintLoading ? "Loading..." : "Refresh"}
          </button>
        </div>

        {complaintMessage && (
          <p style={{ color: "#2563eb", fontSize: 13 }}>
            {complaintMessage}
          </p>
        )}

        {!user?.token && <p>Login to save and view your complaint history.</p>}

        {user?.token && !complaints.length && !complaintLoading && (
          <p>No saved complaints yet.</p>
        )}

        {complaints.map((item) => (
          <div style={itemStyle} key={item._id}>
            <h4>{item.title}</h4>
            <p style={{ margin: "7px 0", color: "#64748b" }}>
              {item.authority || "Complaint draft"}
            </p>
            <small style={{ color: "#8993a7" }}>
              Updated: {item.updatedAt
                ? new Date(item.updatedAt).toLocaleString()
                : "Date unavailable"}
            </small>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
              <button
                className="outline-button"
                onClick={() => {
                  setDraftName(user.name || user.username || "");
                  setDraftAuthority(item.authority || "");
                  setDraftIssue(item.issue || "");
                  setDraft(item.draft || "");
                  setEditingComplaintId(item._id);
                  setDraftError("");
                  setComplaintMessage("Complaint loaded for editing.");
                }}
              >
                Edit
              </button>

              <button
                className="outline-button"
                onClick={() => {
                  setDraft(item.draft || "");
                  setEditingComplaintId(null);
                  setComplaintMessage("Complaint loaded.");
                }}
              >
                View
              </button>

              <button
                className="outline-button"
                onClick={() => deleteSavedComplaint(item._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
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

      {officialResources.map((resource) => (
        <div style={itemStyle} key={resource.name}>
          <h4>{resource.name}</h4>
          <p style={{ margin: "7px 0" }}>{resource.description}</p>
          <a href={resource.url} target="_blank" rel="noreferrer" style={linkStyle}>
            Visit official website <ExternalLink size={14} />
          </a>
        </div>
      ))}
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

      <div style={itemStyle}>
        <h4>National Legal Services Authority (NALSA)</h4>
        <p>Information about free legal services and eligibility under the Legal Services Authorities Act, 1987.</p>
        <a href="https://nalsa.gov.in/" target="_blank" rel="noreferrer" style={linkStyle}>
          Visit NALSA <ExternalLink size={14} />
        </a>
      </div>

      <div style={itemStyle}>
        <h4>District Legal Services Authority (DLSA)</h4>
        <p>Contact your district legal services authority for local legal aid information.</p>
        <a href="https://nalsa.gov.in/" target="_blank" rel="noreferrer" style={linkStyle}>
          Find legal aid information <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );

  // CATEGORY DETAILS
  const renderCategoryPage = () => {
    const details = categoryDetails[selectedCategory];

    if (!details) {
      return <div className="content-card">Select a legal category from the Dashboard.</div>;
    }

    return (
      <div className="content-card" style={{ padding: 24 }}>
        <div className="eyebrow">
          <ShieldCheck size={15} /> LEGAL RIGHTS GUIDE
        </div>

        <h2>{selectedCategory}</h2>
        <p style={{ color: "#64748b", lineHeight: 1.8 }}>
          {details.description}
        </p>

        <div style={cardStyle}>
          <h3 style={sectionTitleStyle}>Practical Starting Points</h3>
          {details.points.map((point, index) => (
            <div style={itemStyle} key={index}>
              {index + 1}. {point}
            </div>
          ))}
        </div>

        <div style={cardStyle}>
          <h3 style={sectionTitleStyle}>Official Information</h3>
          <a href={details.url} target="_blank" rel="noreferrer" style={linkStyle}>
            Open official source <ExternalLink size={14} />
          </a>
        </div>

        <button
          className="primary-button"
          onClick={() => {
            setQuestion(`Please explain my rights and possible next steps related to ${selectedCategory}.`);
            openPage("AI Legal Assistant");
          }}
        >
          Ask AI about this category <ArrowUpRight size={16} />
        </button>
      </div>
    );
  };

  // CONSTITUTION LIBRARY
  const renderConstitutionLibrary = () => (
    <div className="page-container subpage">
      <div className="eyebrow">
        <BookOpen size={15} /> CONSTITUTION READER
      </div>

      <h1>Constitution of India</h1>

      <p className="subpage-description">
        Read plain-language introductions to selected constitutional provisions. Use the official text for exact wording.
      </p>

      <div className="content-card" style={{ padding: 22, marginBottom: 18 }}>
        <h2>Official Constitution Text</h2>
        <p style={{ color: "#64748b", lineHeight: 1.7 }}>
          These summaries are learning notes, not a substitute for the official Constitution.
        </p>
        <a
          href="https://legislative.gov.in/constitution-of-india/"
          target="_blank"
          rel="noreferrer"
          style={linkStyle}
        >
          Read official Constitution <ExternalLink size={14} />
        </a>
      </div>

      <div className="constitution-grid">
        {constitutionSections.map((section) => (
          <article className="content-card" key={section.title}>
            <span style={{ color: "#7959c7", fontSize: 11, fontWeight: 700 }}>
              {section.part}
            </span>
            <h3 style={{ margin: "9px 0", fontSize: 16 }}>
              {section.title}
            </h3>
            <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.75 }}>
              {section.summary}
            </p>
            {section.note && (
              <p style={{ color: "#92400e", fontSize: 12, marginTop: 10 }}>
                {section.note}
              </p>
            )}
          </article>
        ))}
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
          <button className="mobile-close" onClick={() => setMenuOpen(false)}>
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

          <button className="nav-item settings" onClick={() => openPage("Legal Research")}>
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

            <button onClick={handleLogout} title="Logout">
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)} />
      )}

      <main className="main-content">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMenuOpen(true)}>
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

            <div className="search-box">
              <Search size={16} />
              <input
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search rights, laws..."
              />
              {globalSearch && (
                <button onClick={() => setGlobalSearch("")}>
                  <X size={14} />
                </button>
              )}

              {globalSearch.trim() && (
                <div className="search-results">
                  <strong>LEGAL CATEGORIES</strong>
                  {matchingCategories.map((name) => (
                    <button key={name} onClick={() => openCategory(name)}>
                      {name}
                    </button>
                  ))}

                  <strong>CONSTITUTION</strong>
                  {matchingConstitutionSections.map((section) => (
                    <button
                      key={section.title}
                      onClick={() => openPage("Constitution Library")}
                    >
                      {section.title}
                    </button>
                  ))}

                  <strong>OFFICIAL RESOURCES</strong>
                  {matchingResources.map((resource) => (
                    <a
                      key={resource.name}
                      href={resource.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {resource.name}
                    </a>
                  ))}

                  {!matchingCategories.length &&
                    !matchingResources.length &&
                    !matchingConstitutionSections.length && (
                      <p>No matches. Try another keyword.</p>
                    )}
                </div>
              )}
            </div>

            <div className="top-menu-wrap">
              <button
                className="notification"
                onClick={() => {
                  setNotificationOpen(!notificationOpen);
                  setProfileOpen(false);
                }}
              >
                <Bell size={19} />
              </button>

              {notificationOpen && (
                <div className="top-dropdown">
                  <strong>Notifications</strong>
                  <p>You are all caught up. There are no new notifications.</p>
                </div>
              )}
            </div>

            <div className="top-menu-wrap">
              <button
                className="top-avatar"
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  setNotificationOpen(false);
                }}
              >
                {(user.name || user.username || "U").charAt(0).toUpperCase()}
              </button>

              {profileOpen && (
                <div className="top-dropdown">
                  <strong>{user.name || user.username}</strong>
                  <p>@{user.username || "user"}</p>
                  <button onClick={handleLogout}>
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              )}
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

        {active === "Legal Category" && (
          <div className="page-container subpage">
            <div className="eyebrow">
              <ShieldCheck size={14} /> RIGHTS AND LEGAL INFORMATION
            </div>
            <h1>{selectedCategory}</h1>
            <p className="subpage-description">
              Understand the topic and find relevant official information.
            </p>
            {renderCategoryPage()}
          </div>
        )}

        {active === "Constitution Library" && renderConstitutionLibrary()}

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