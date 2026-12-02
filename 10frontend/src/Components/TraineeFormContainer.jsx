/* KE */

import { useState } from "react";
import { API_URL } from "../utils/auth";

const EMPTY = { name: "", email: "", password: "", contact: "", address: "", program: "" };

const COPY = {
  register: {
    title: "Create Account",
    intro: "Register as a new trainee applicant.",
    submit: "Create Account",
    busy: "Creating...",
    switchText: "Already have an account?",
    switchLabel: "Sign In",
    switchTo: "login",
  },
  login: {
    title: "Applicant Sign In",
    intro: "Enter your registered account details.",
    submit: "Sign In",
    busy: "Signing in...",
    switchText: "Don't have an account?",
    switchLabel: "Create Account",
    switchTo: "register",
  },
  apply: {
    title: "Training Application",
    intro: "Select your preferred training program.",
    submit: "Submit Application",
    busy: "Submitting...",
  },
};

// Sends the chosen file to the backend. Throws an Error if it fails.
const uploadFile = async (selectedFile) => {
  const formData = new FormData();
  formData.append("file", selectedFile);

  const response = await fetch(`${API_URL}/api/upload`, {
    method: "POST",
    body: formData,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Upload failed.");
};

// mode: "register" | "login" | "apply"
// programs: list from the admin ({ id, programName, description, schedule }), used in "apply" mode
const TraineeFormContainer = ({ mode, programs = [], onSubmit, onNavigate }) => {
  const [form, setForm] = useState(EMPTY);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // File picked in "apply" mode. It is sent when the trainee clicks Submit Application.
  const [file, setFile] = useState(null);
  // Changing this key remounts the file input so its displayed filename is cleared too
  const [inputKey, setInputKey] = useState(0);

  const copy = COPY[mode];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const clearFile = () => {
    setFile(null);
    setInputKey((key) => key + 1);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const cleaned = {
      name: form.name.trim().replace(/\s+/g, " "),
      email: form.email.trim(),
      password: form.password,
      contact: form.contact.trim(),
      address: form.address.trim().replace(/\s+/g, " "),
      program: form.program,
    };

    if (mode === "register" && Object.entries(cleaned).some(([k, v]) => k !== "program" && !v)) {
      setError("Please complete all fields.");
      return;
    }
    if (mode === "login" && (!cleaned.email || !cleaned.password)) {
      setError("Enter your email and password.");
      return;
    }
    if (mode === "apply" && !cleaned.program) {
      setError("Please select a training program.");
      return;
    }

    // The file is required
    if (mode === "apply" && !file) {
      setError("Please choose a file.");
      return;
    }

    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      // 1) Save the application
      await onSubmit(mode === "apply" ? cleaned.program : cleaned);

      // 2) Apply mode only: send the chosen file together with the application
      if (mode === "apply" && file) {
        try {
          await uploadFile(file);
          setSuccess("Application submitted and file uploaded.");
        } catch (uploadError) {
          setError("Application submitted, but the file was not uploaded: " + uploadError.message);
        }
        clearFile();
      }

      setForm(EMPTY);
      setSubmitting(false);
    } catch (e) {
      setError(e.message);
      setSubmitting(false);
    }
  };

  return (
    <section id="FormContainer" className={mode === "apply" ? "section-card" : "form-card"}>
      <h1>{copy.title}</h1>
      <p>{copy.intro}</p>

      <form id={`${mode}Form`} onSubmit={handleSubmit} noValidate>
        {mode === "register" && (
          <>
            <label htmlFor="traineeName">Full Name</label>
            <input id="traineeName" name="name" value={form.name} onChange={handleChange} placeholder="Enter your full name" autoComplete="name" />
          </>
        )}

        {mode !== "apply" && (
          <>
            <label htmlFor="traineeEmail">Email Address</label>
            <input id="traineeEmail" type="email" name="email" value={form.email} onChange={handleChange} placeholder="Enter your email" autoComplete="email" />

            <label htmlFor="traineePassword">Password</label>
            <input
              id="traineePassword"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder={mode === "register" ? "Create a password" : "Enter your password"}
              autoComplete={mode === "register" ? "new-password" : "current-password"}
            />
          </>
        )}

        {mode === "register" && (
          <>
            <label htmlFor="traineeContact">Contact Number</label>
            <input id="traineeContact" name="contact" value={form.contact} onChange={handleChange} placeholder="Enter your contact number" autoComplete="tel" />

            <label htmlFor="traineeAddress">Address</label>
            <input id="traineeAddress" name="address" value={form.address} onChange={handleChange} placeholder="Enter your address" autoComplete="street-address" />
          </>
        )}

        {mode === "apply" && (
          <>
            <label>Available Training Programs</label>

            {programs.length === 0 && <p>No training programs are open right now.</p>}

            {programs.map((p) => (
              <label className="program-card" key={p.id}>
                <input
                  type="radio"
                  name="program"
                  value={p.programName}
                  checked={form.program === p.programName}
                  onChange={handleChange}
                />
                <span>
                  {p.programName}
                  {p.schedule && <small> ({p.schedule})</small>}
                </span>
              </label>
            ))}

            {/* File chooser: before the Submit button. It is sent when Submit Application is clicked. */}
            <label htmlFor="traineeFile">Upload File</label>
            <input
              key={inputKey}
              id="traineeFile"
              type="file"
              onChange={(e) => setFile(e.target.files[0] || null)}
            />
            {file && (
              <button type="button" className="danger-btn" onClick={clearFile}>
                Delete
              </button>
            )}
          </>
        )}

        <button type="submit" className="primary-btn" disabled={submitting}>
          {submitting ? copy.busy : copy.submit}
        </button>

        {success && <p className="message" role="status"> {success} </p>}

        {error && (
          <p className="message form-error" role="alert"> {error} </p>
        )}
      </form>

      {copy.switchTo && (
        <p>
          {copy.switchText}
          <button type="button" onClick={() => onNavigate(copy.switchTo)}>
            {copy.switchLabel}
          </button>
        </p>
      )}
    </section>
  );
};

export default TraineeFormContainer;