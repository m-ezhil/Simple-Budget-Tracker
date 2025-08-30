import { TrackerHistory } from "./TrackerHistory";

export function TrackerHistoryList({ histories, onDeleteHistory }) {
  return (
    <div className="container">
      <ul className="row">
        {histories.map((history) => (
          <TrackerHistory
            history={history}
            onDeleteHistory={onDeleteHistory}
            key={history.id} />
        ))}
      </ul>
    </div>
  );
}
