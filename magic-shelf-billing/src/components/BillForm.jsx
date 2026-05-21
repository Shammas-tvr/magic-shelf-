import ItemsTable from './ItemsTable'

function BillForm({ billInfo, setBillInfo, items, setItems, totals, onPrint, onSavePDF, saving, selectedPrinter, onChangePrinter }) {
  const update = (field, value) =>
    setBillInfo((prev) => ({ ...prev, [field]: value }))

  const today = new Date().toISOString().split('T')[0]

  return (
    <div>
      <div className="panel">
        <div className="panel-title">Bill Details</div>
        <div className="two-col">
          <div className="field">
            <label>Bill No.</label>
            <input
              value={billInfo.billNo}
              readOnly
              style={{ background: '#e8f4fd', color: '#1a5276', fontWeight: 700, cursor: 'not-allowed' }}
            />
          </div>
          <div className="field">
            <label>Date</label>
            <input
              type="date"
              value={today}
              min={today}
              max={today}
              readOnly
              style={{ background: '#e8f4fd', color: '#1a5276', fontWeight: 600, cursor: 'not-allowed' }}
            />
          </div>
        </div>
        <div className="field">
          <label>Customer Name</label>
          <input
            placeholder="Enter customer name"
            value={billInfo.customerName}
            onChange={(e) => update('customerName', e.target.value)}
          />
        </div>
        <div className="field">
          <label>GST Rate</label>
          <select
            value={billInfo.gstRate}
            onChange={(e) => update('gstRate', parseFloat(e.target.value))}
          >
            <option value={0}>0% — Exempt</option>
            <option value={5}>5%</option>
            <option value={12}>12%</option>
            <option value={18}>18%</option>
            <option value={28}>28%</option>
          </select>
        </div>
      </div>

      <div className="panel">
        <div className="panel-title">Items</div>
        <ItemsTable items={items} setItems={setItems} />
      </div>

      <div className="panel">
        <div className="panel-title">Charges & Summary</div>
        <div className="field" style={{ maxWidth: '50%' }}>
          <label>Discount (₹)</label>
          <input
            type="number"
            min="0"
            placeholder="0.00"
            value={billInfo.discount}
            onChange={(e) => update('discount', e.target.value)}
          />
        </div>

        <div className="summary-box">
          <div className="gst-row">
            <span>Subtotal</span>
            <span>₹{totals.subtotal.toFixed(2)}</span>
          </div>
          {totals.discountAmount > 0 && (
            <div className="gst-row discount">
              <span>Discount</span>
              <span>− ₹{totals.discountAmount.toFixed(2)}</span>
            </div>
          )}
          <div className="gst-row">
            <span>GST ({billInfo.gstRate}%)</span>
            <span>₹{totals.gstAmount.toFixed(2)}</span>
          </div>
          <div className="gst-total">
            <span>Grand Total</span>
            <span>₹{totals.grandTotal.toFixed(2)}</span>
          </div>
        </div>

        {/* Show selected printer */}
        {selectedPrinter && (
          <div style={{
            marginTop: '1rem', padding: '8px 12px',
            background: '#e8f4fd', borderRadius: 8,
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <span style={{ fontSize: 12, color: '#1a5276' }}>
              🖨 <b>{selectedPrinter}</b>
            </span>
            <button
              onClick={onChangePrinter}
              style={{
                fontSize: 11, color: '#2a7ab8', background: 'none',
                border: 'none', cursor: 'pointer', textDecoration: 'underline'
              }}
            >
              Change
            </button>
          </div>
        )}

        <div className="btn-group">
          <button className="save-btn" onClick={onSavePDF} disabled={saving}>
            {saving ? '⏳ Saving...' : '💾 Save as PDF'}
          </button>
          <button className="print-btn" onClick={onPrint} disabled={saving}>
            {saving ? '⏳ Please wait...' : '🖨 Print Invoice'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default BillForm