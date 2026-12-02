import { useEffect, useState } from "react";
import { getApplications, setApplicationStatus } from "../api/applicationApi";
import "../TrainingProgramStyle.css";

const STATUSES = ["Pending", "For CI", "Accepted", "Rejected"];

// Admin: see every trainee application and change its status
function ApplicationManagerContainer() {
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    getApplications()
      .then((rows) => {
        if (!cancelled) setApplications(rows);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleStatus(id, status) {
    setError("");
    setMessage("");

    try {
      await setApplicationStatus(id, status);
      setApplications((prev) =>
        prev.map((a) => (a.id === id ? { ...a, status } : a)),
      );
      setMessage("Application status updated.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="programCard">
      <h2>Trainee Applications</h2>

      {message && <p className="programMessage">{message}</p>}
      {error && <p className="programError">{error}</p>}

      {applications.length === 0 ? (
        <p>No applications yet.</p>
      ) : (
        <div className="programScroll">
          <table>
            <thead>
              <tr>
                <th>Trainee</th>
                {/* 2.3.2 added: applicant details */}
                <th>Email</th>
                <th>Contact</th>
                <th>Address</th>
                <th>Program</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((a) => (
                <tr key={a.id}>
                  <td>{a.traineeName}</td>
                  {/* 2.3.2 added: applicant details */}
                  <td>{a.email}</td>
                  <td>{a.contact}</td>
                  <td>{a.address}</td>
                  <td>{a.program}</td>
                  <td>
                    <select
                      value={a.status}
                      onChange={(e) => handleStatus(a.id, e.target.value)}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ApplicationManagerContainer;