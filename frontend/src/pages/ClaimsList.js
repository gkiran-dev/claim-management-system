import React, { useEffect, useState } from "react";
import { getClaims } from "../services/claimService";

function ClaimsList({ refresh }) {
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [page, setPage] = useState(1);
  const [pageSize] = useState(5);
  const [total, setTotal] = useState(0);
  const [status, setStatus] = useState("");


  useEffect(() => {
    loadClaims();
  }, [refresh, page, status]);

  const loadClaims = async () => {
    try {
      setLoading(true);
      setError("");
      const result = await getClaims(page, pageSize, status);
      setClaims(result.data);
      setTotal(result.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.ceil(total / pageSize);

  if (loading) return <p>Loading claims...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>Claims List</h2>

      <label>Status Filter: </label>
      <select
        value={status}
        onChange={(e) => {
          setPage(1);
          setStatus(e.target.value);
        }}
      >
        <option value="">All</option>
        <option value="New">New</option>
        <option value="Approved">Approved</option>
        <option value="Rejected">Rejected</option>
      </select>
      {
        claims.length === 0 && <p>No claims found.</p>
      }
      {
        claims.length > 0 &&
        <div>
          <table border="1" cellPadding="8" style={{ marginTop: "10px", width: "100%" }} >
            <thead>
              <tr>
                <th>ID</th>
                <th>Policy</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {claims.map((c) => (
                <tr key={c.ClaimId}>
                  <td>{c.ClaimId}</td>
                  <td>{c.PolicyNumber}</td>
                  <td>{c.ClaimAmount}</td>
                  <td>{c.Status}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="pagination">
            <button
              className="secondary"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>

            <span>
              Page {page} of {totalPages}
            </span>

            <button
              className="secondary"
              disabled={page === totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </div>
      }
    </div>
  );
}

export default ClaimsList;