import { useState } from "react";
import { API_URL } from "../utils/auth";

const TraineeUpload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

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
      if (response.ok) setFile(null);
    } catch {
      setMessage("Can't reach the server.");
    }
  };

  return (
    <section className="section-card">
      <h1>Upload File</h1>

      <form onSubmit={handleUpload}>
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <button type="submit" className="primary-btn">Upload</button>
      </form>

      {message && <p className="notice">{message}</p>}
    </section>
  );
};

export default TraineeUpload;