import { useEffect, useState } from "react"; //2.3.2 added: for file download
import { getApplications, setApplicationStatus, openApplicationFile } from "../api/applicationApi";
import { deleteTrainee } from "../api/applicationApi"; // 2.3.2 added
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

  async function handleViewFile(application) {
    setError("");
    setMessage("");

    try {
      await openApplicationFile(application.id, application.fileName);
    } catch (err) {
      setError(err.message);
    }
  }

    // 2.3.2 added: delete the trainee's account, applications and files
  async function handleDeleteTrainee(application) {
    const confirmed = window.confirm(
      `Delete ${application.traineeName}'s account?\n\nThis also deletes all of their applications and uploaded files. It cannot be undone.`,
    );
    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      await deleteTrainee(application.traineeId);
      setApplications((prev) =>
        prev.filter((a) => a.traineeId !== application.traineeId),
      );
      setMessage(`${application.traineeName}'s account was deleted.`);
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
                <th>Program</th>
                <th>File</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((a) => (
                <tr key={a.id}>
                  <td>{a.traineeName}</td>
                  <td>{a.program}</td>
                  <td>
                    {a.fileName ? (
                      <button
                        type="button"
                        className="programBtn"
                        onClick={() => handleViewFile(a)}
                      >
                        View file
                      </button>
                    ) : (
                      "No file"
                    )}
                    {a.fileName && <small> {a.fileName}</small>}
                  </td>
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
                  <td>
                    <button
                      type="button"
                      className="programBtn programBtnDanger"
                      onClick={() => handleDeleteTrainee(a)}
                    >
                      Delete
                    </button>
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