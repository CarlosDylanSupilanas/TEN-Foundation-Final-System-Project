/* KE */

// One place for everything that depends on the status
const STATUS_INFO = {
  Pending: {
    className: "status pending",
    message: "Your application is awaiting evaluation.",
  },
  "For CI": {
    className: "status for-ci",
    message: "Undergoing Character Investigation.",
  },
  Accepted: {
    className: "status accepted",
    message: "Congratulations! Your application has been accepted.",
  },
  Rejected: {
    className: "status rejected",
    message: "Your application was not approved.",
  },
};

// A single application card
const ApplicationCard = ({ application }) => {
  const { program, traineeName, status } = application;
  const info = STATUS_INFO[status] ?? STATUS_INFO.Pending;

  return (
    <article className="application-card">
      <h3>{program}</h3>

      <p>
        <strong>Trainee Name:</strong> {traineeName}
      </p>

      <p>
        <strong>Application Status:</strong>
      </p>
      <span className={info.className}>{status}</span>

      <p>{STATUS_INFO[status]?.message}</p>
    </article>
  );
};

const TraineeListContainer = ({ applications, notice }) => {
  const hasApplications = applications.length > 0;

  return (
    <section className="section-card">
      <h1>Training Resources</h1>
      <p>Check the current status of your applications.</p>

      {notice && <p className="notice">{notice}</p>}

      {!hasApplications && (
        <p className="empty-list">You have no submitted applications.</p>
      )}

      {hasApplications && (
        <div id="applicationList">
          {applications.map((application) => (
            <ApplicationCard key={application.id} application={application} />
          ))}
        </div>
      )}
    </section>
  );
};

export default TraineeListContainer;