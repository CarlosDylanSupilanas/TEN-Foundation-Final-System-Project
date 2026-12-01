import { useEffect, useState } from "react";
import {
  getPrograms,
  addProgram,
  editProgram,
  deleteProgram,
} from "../api/trainingProgramApi";
import "../TrainingProgramStyle.css";

const emptyForm = { programName: "", description: "", schedule: "" };

// 2.3.1 Manage Training Programs: add, view, edit and delete
function TrainingProgramContainer() {
  const [programs, setPrograms] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null); // null = adding a new program
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0); // bump it to reload the list

  // Loads the list when the page opens and after every add / edit / delete
  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const rows = await getPrograms();
        if (cancelled) return;
        setPrograms(rows);
      } catch (err) {
        if (cancelled) return;
        console.error("Programs load failed:", err);
        setError(err.message);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [version]);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      if (editingId === null) {
        await addProgram(form);
        setMessage("Training program added.");
      } else {
        await editProgram(editingId, form);
        setMessage("Training program updated.");
      }
      resetForm();
      setVersion((v) => v + 1);
    } catch (err) {
      setError(err.message);
    }
  }

  function handleEdit(program) {
    setEditingId(program.id);
    setForm({
      programName: program.programName,
      description: program.description,
      schedule: program.schedule,
    });
    setError("");
    setMessage("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(program) {
    if (!window.confirm('Delete "' + program.programName + '"?')) return;
    setError("");
    setMessage("");

    try {
      await deleteProgram(program.id);
      if (editingId === program.id) resetForm();
      setMessage("Training program deleted.");
      setVersion((v) => v + 1);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="programs">
      <div className="programCard">
        <h2>{editingId === null ? "Add Training Program" : "Edit Training Program"}</h2>

        <form onSubmit={handleSubmit}>
          <label>
            Program name
            <input
              type="text"
              name="programName"
              value={form.programName}
              onChange={handleChange}
              maxLength={255}
              required
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={4}
              required
            />
          </label>

          <label>
            Schedule
            <input
              type="text"
              name="schedule"
              placeholder="e.g. Mon-Fri, 8:00 AM - 12:00 PM"
              value={form.schedule}
              onChange={handleChange}
              maxLength={255}
              required
            />
          </label>

          <div className="programButtons">
            <button type="submit" className="programBtn">
              {editingId === null ? "Add Program" : "Save Changes"}
            </button>
            {editingId !== null && (
              <button type="button" className="programBtn programBtnGray" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>

        {message && <p className="programMessage">{message}</p>}
        {error && <p className="programError">{error}</p>}
      </div>

      <div className="programCard">
        <h2>Training Programs</h2>

        {programs.length === 0 ? (
          <p>No training programs yet.</p>
        ) : (
          <div className="programScroll">
            <table>
              <thead>
                <tr>
                  <th>Program name</th>
                  <th>Description</th>
                  <th>Schedule</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {programs.map((program) => (
                  <tr key={program.id}>
                    <td>{program.programName}</td>
                    <td>{program.description}</td>
                    <td>{program.schedule}</td>
                    <td className="programActions">
                      <button className="programBtn" onClick={() => handleEdit(program)}>
                        Edit
                      </button>
                      <button
                        className="programBtn programBtnDanger"
                        onClick={() => handleDelete(program)}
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
    </div>
  );
}

export default TrainingProgramContainer;