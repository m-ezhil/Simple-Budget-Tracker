export function TrackerHistory({ history, onDeleteHistory }) {
  return (
    <li
      className={`col-lg-5 my-1 mx-md-1 card bg-opacity-25 ${history.amount < 0
          ? "bg-danger border-danger"
          : "bg-success border-success"}`}
    >
      <div className="card-body">
        <div className="row ">
          <p className="col-12 col-md-8">{history.description}</p>
          <p
            className={`col-9 col-md-4 text-md-end fw-bold ${history.amount < 0 ? "text-danger" : "text-success"}`}
          >
            {history.amount}₹
          </p>
          <button
            className="col-3 col-md-12 btn btn-danger"
            onClick={() => onDeleteHistory(history.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}
