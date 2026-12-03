import { useNavigate } from "react-router-dom";
import TrainingProgramContainer from "../Components/TrainingProgramContainer";
import ApplicationManagerContainer from "../Components/ApplicationManagerContainer";
import "../TrainingProgramStyle.css";

// Trainee Management page (2.3.1), opened from the Inventory page
function TrainingProgramsPage() {
  const navigate = useNavigate();

  return (
    <section className="programsPage">
      <div className="programsTop">
        <h1>Trainee Management</h1>
        <button className="programBtn programBtnGray" onClick={() => navigate("/inventory")}>
          Back to Inventory
        </button>
      </div>

      <TrainingProgramContainer />
      <ApplicationManagerContainer />
    </section>
  );
}

export default TrainingProgramsPage;