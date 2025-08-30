import { useState } from "react";

export function TrackerForm({ onAddHistory }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState(0);
  const [type, setType] = useState(1);

  function handleAddHistory(ev) {
    ev.preventDefault();
    if (!description || !amount) return;

    const history = {
      id: crypto.randomUUID,
      description,
      amount: amount * type,
    };
    onAddHistory(history);

    setAmount(0);
    setDescription("");
  }

  return (
    <>
      <div className="card mb-4 shadow-sm">
        <div className="card-body">
          <h5 className="card-title">Add Transaction</h5>

          <form>
            <label>Description </label>
            <textarea
              className="form-control"
              type="text"
              value={description}
              onChange={(el) => setDescription(el.target.value)} />{" "}
            <br />
            <label>Amount </label>
            <input
              className="form-control "
              type="number"
              min={0}
              value={amount}
              onChange={(el) => setAmount(Number(el.target.value))} />{" "}
            <br />
            <div>
              <label>Transaction Type</label>
              <select
                className="form-control mb-2"
                onChange={(el) => setType(Number(el.target.value))}
              >
                <option value={1}>Income</option>
                <option value={-1}>Expense</option>
              </select>
              <button className="btn btn-primary" onClick={handleAddHistory}>
                Add Transaction
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
