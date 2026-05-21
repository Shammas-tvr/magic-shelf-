function InvoicePreview({ billInfo, items, totals }) {
  const formatDate = (dateStr) => {
    if (!dateStr) return '—'
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric'
    })
  }

  const filledItems = items.filter((i) => i.name.trim() !== '')

  return (
    <div>
      <div className="preview-label">Live Preview</div>
      <div className="invoice-wrap" id="printable-invoice">
        <div className="invoice-sheet">

          <div className="inv-header">
            <div className="inv-label">INVOICE</div>
            <div className="shop-name">MAGIC SHELF</div>
            <div className="tagline">STATIONERY & GIFTS</div>
            <div className="address">
              VIRAJPET NEAR UMER BIRIYANI, KODAGU, KARNATAKA 571218 &nbsp;☎ 7795291598
            </div>
          </div>

          <div className="inv-meta">
            <span>Bill No: <b>{billInfo.billNo || '—'}</b></span>
            <span>Date: <b>{formatDate(billInfo.date)}</b></span>
          </div>

          <div className="inv-customer">
            Customer: <b>{billInfo.customerName || '—'}</b>
          </div>

          <table className="inv-table">
            <thead>
              <tr>
                <th style={{ width: '7%' }}>Sl.</th>
                <th style={{ width: '38%' }}>Particulars</th>
                <th style={{ width: '13%' }}>Qty</th>
                <th style={{ width: '18%' }}>Rate (₹)</th>
                <th style={{ width: '24%' }}>Amount (₹)</th>
              </tr>
            </thead>
            <tbody>
              {filledItems.length > 0 ? (
                filledItems.map((item, i) => {
                  const amt = (parseFloat(item.qty) || 0) * (parseFloat(item.rate) || 0)
                  return (
                    <tr key={item.id}>
                      <td>{i + 1}</td>
                      <td className="part">{item.name}</td>
                      <td>{item.qty}</td>
                      <td>₹{parseFloat(item.rate || 0).toFixed(2)}</td>
                      <td>₹{amt.toFixed(2)}</td>
                    </tr>
                  )
                })
              ) : (
                <tr>
                  <td colSpan={5} style={{ textAlign: 'center', color: '#aaa', padding: '20px' }}>
                    Add items to see them here
                  </td>
                </tr>
              )}
            </tbody>
            <tfoot>
              <tr className="spacer"><td colSpan={5}></td></tr>
              <tr className="sum-row">
                <td colSpan={3}></td>
                <td className="sum-label">Subtotal</td>
                <td className="sum-val">₹{totals.subtotal.toFixed(2)}</td>
              </tr>
              {totals.discountAmount > 0 && (
                <tr className="sum-row discount-row">
                  <td colSpan={3}></td>
                  <td className="sum-label">Discount</td>
                  <td className="sum-val">− ₹{totals.discountAmount.toFixed(2)}</td>
                </tr>
              )}
              <tr className="sum-row">
                <td colSpan={3}></td>
                <td className="sum-label">GST ({billInfo.gstRate}%)</td>
                <td className="sum-val">₹{totals.gstAmount.toFixed(2)}</td>
              </tr>
              <tr className="grand-row">
                <td colSpan={3}></td>
                <td className="sum-label">Grand Total</td>
                <td className="sum-val">₹{totals.grandTotal.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>

          <div className="inv-footer">
            <span>Thank you for shopping at Magic Shelf!</span>
            <span>Authorised Signature: _______________</span>
          </div>

        </div>
      </div>
    </div>
  )
}

export default InvoicePreview