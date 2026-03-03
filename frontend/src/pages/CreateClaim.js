import React, { useState } from "react";
import { createClaim } from "../services/claimService";

function CreateClaim({ onCreated }) {
  const [policyNumber, setPolicyNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      await createClaim({
        policyNumber,
        claimAmount: amount,
        createdBy: 1
      });

      alert("Claim Created");
      setPolicyNumber("");
      setAmount("");
      onCreated();
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

 return (
    <div>
      <h2>Create Claim</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group form-group-right">
        <label>Policy Number</label>
        <input
          value={policyNumber}
          onChange={(e) => setPolicyNumber(e.target.value)}
          required
        />
      </div>

      <div className="form-group form-group-right">
        <label>Claim Amount</label>
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="primary" disabled={loading}>
        {loading ? "Creating..." : "Create Claim"}
      </button>
      </form>
    </div>
  );
}

export default CreateClaim;