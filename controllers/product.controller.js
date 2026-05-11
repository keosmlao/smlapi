const db = require('../db');

const CUST_FILTER = `
  ic.code IN (
    SELECT item_code FROM ic_trans_detail
    WHERE cust_code = $1 AND trans_flag = '44'
  )
`;

exports.getCategories = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      `SELECT DISTINCT cat.code AS cat_code, cat.name_1 AS cat_name
       FROM ic_inventory ic
       LEFT JOIN public.ic_category cat ON cat.code = ic.item_category
       WHERE ${CUST_FILTER} AND cat.code IS NOT NULL
       ORDER BY cat.name_1`,
      [id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getBrands = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      `SELECT DISTINCT ic.item_brand AS brand
       FROM ic_inventory ic
       WHERE ${CUST_FILTER} AND ic.item_brand IS NOT NULL AND TRIM(ic.item_brand) <> ''
       ORDER BY ic.item_brand`,
      [id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getUnits = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      `SELECT DISTINCT ic.unit_standard AS unit
       FROM ic_inventory ic
       WHERE ${CUST_FILTER} AND ic.unit_standard IS NOT NULL AND TRIM(ic.unit_standard) <> ''
       ORDER BY ic.unit_standard`,
      [id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await db.query(
      `select ic.code,barcode,ic.name_1,unit_cost as unit_code,item_brand,item_category as cat_code,cat.name_1 as cat_name from ic_inventory ic
      left join ic_inventory_barcode bar on bar.ic_code=ic.code
      left join public.ic_category cat on cat.code=ic.item_category
       WHERE ic.code IN (
         SELECT item_code FROM ic_trans_detail
         WHERE cust_code = $1 AND trans_flag = '44'
       )`,
      [id]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
