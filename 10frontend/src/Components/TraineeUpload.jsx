import { useState } from "react";
import { API_URL } from "../utils/auth";

const TraineeUpload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  // Changing this key remounts the file input so its displayed filename is cleared too
  const [inputKey, setInputKey] = useState(0);

  const clearFile = () => {
    setFile(null);
    setInputKey((key) => key + 1);
  };

  const handleDelete = () => {
    clearFile();
    setMessage("File removed.");
  };

  const handleUpload = async (event) => {
    event.preventDefault();
    if (!file) {
      setMessage("Please choose a file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(`${API_URL}/api/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      setMessage(data.message);
      if (response.ok) clearFile();
    } catch {
      setMessage("Can't reach the server.");
    }
  };

  return (
    <div style={{ marginTop: 25, paddingTop: 20, borderTop: "1px solid #eadfd6" }}>
      <h3>Upload File</h3>

      <form onSubmit={handleUpload}>
        <input
          key={inputKey}
          type="file"
          onChange={(e) => {
            setFile(e.target.files[0] || null);
            setMessage("");
          }}
        />
        <button type="submit" className="primary-btn">Upload</button>
        {file && (
          <button type="button" className="danger-btn" onClick={handleDelete}>
            Delete
          </button>
        )}
      </form>

      {message && <p className="notice">{message}</p>}
    </div>
  );
};

export default TraineeUpload;