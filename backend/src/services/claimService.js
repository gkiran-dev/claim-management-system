const { poolPromise, sql } = require("../config/db");

async function getAllClaims(page = 1, pageSize = 5, status = "") {
  const pool = await poolPromise;

  const offset = (page - 1) * pageSize;

  let query = `
    SELECT * FROM Claims
    WHERE (@Status = '' OR Status = @Status)
    ORDER BY ClaimId
    OFFSET @Offset ROWS
    FETCH NEXT @PageSize ROWS ONLY;

    SELECT COUNT(*) AS TotalCount
    FROM Claims
    WHERE (@Status = '' OR Status = @Status);
  `;

  const result = await pool.request()
    .input("Status", sql.VarChar, status)
    .input("Offset", sql.Int, offset)
    .input("PageSize", sql.Int, pageSize)
    .query(query);

  return {
    data: result.recordsets[0],
    total: result.recordsets[1][0].TotalCount
  };
}

async function createClaim(data) {
  const pool = await poolPromise;
  const result = await pool.request()
    .input("PolicyNumber", sql.VarChar, data.policyNumber)
    .input("ClaimAmount", sql.Decimal(12,2), data.claimAmount)
    .input("Status", sql.VarChar, "New")
    .input("CreatedBy", sql.Int, data.createdBy)
    .query(`
      INSERT INTO Claims (PolicyNumber, ClaimAmount, Status, CreatedBy)
      VALUES (@PolicyNumber, @ClaimAmount, @Status, @CreatedBy)
    `);

  return result;
}

module.exports = {
  getAllClaims,
  createClaim
};