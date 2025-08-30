import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import { TrackerHistoryList } from "./TrackerHistoryList";
import { TrackerForm } from "./TrackerForm";

let histories = [
  {
    id: "1",
    description: "Salary",
    amount: 10000,
  },
  { id: "2", description: "Coffe", amount: -75 },
];

export default function App() {
  const [trackHistory, setTrackHistory] = useState(histories);
  const balance = trackHistory.reduce((total, cur) => total + cur.amount, 0);

  function handleAddHistory(history) {
    setTrackHistory((histories) => [...histories, history]);
  }

  function handleDeleteHistory(historyID) {
    setTrackHistory((histories) =>
      histories.filter((history) => history.id !== historyID)
    );
  }

  return (
    <>
      <div className="container mt-4">
        <h1 className="text-center my-4">Budget Tracker</h1>
        <div className="row">
          <div className="col-12 col-lg-4">
            <TrackerForm onAddHistory={handleAddHistory} />
            <div className="alert alert-primary">
              <strong>balance: {balance}</strong>
            </div>
          </div>
          <div className="col-md-8">
            <TrackerHistoryList
              histories={trackHistory}
              onDeleteHistory={handleDeleteHistory}
            />
          </div>
        </div>
      </div>
    </>
  );
}


