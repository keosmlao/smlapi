const db = require('../db');

exports.getInvoices = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      `SELECT *
       FROM ic_trans
       WHERE cust_code = $1 AND trans_flag = '44'
       ORDER BY doc_date DESC, doc_no DESC`,
      [id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getInvoiceDetail = async (req, res) => {
  try {
    const { id, docNo } = req.params;
    const result = await db.query(
      `SELECT *
       FROM ic_trans_detail
       WHERE cust_code = $1 AND trans_flag = '44' AND doc_no = $2`,
      [id, docNo]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
