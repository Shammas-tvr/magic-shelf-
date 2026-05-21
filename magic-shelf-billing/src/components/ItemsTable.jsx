function ItemsTable({ items, setItems }) {
  const addRow = () => {
    const newId = items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1
    setItems([...items, { id: newId, name: '', qty: 1, rate: '' }])
  }

  const removeRow = (id) => {
    if (items.length === 1) return
    setItems(items.filter((i) => i.id !== id))
  }

  const updateItem = (id, field, value) => {
    setItems(items.map((i) => (i.id === id ? { ...i, [field]: value } : i)))
  }

  return (
    <>
      <table className="items-table">
        <colgroup>
          <col style={{ width: '35%' }} />
          <col style={{ width: '15%' }} />
          <col style={{ width: '20%' }} />
          <col style={{ width: '22%' }} />
          <col style={{ width: '8%' }} />
        </colgroup>
        <thead>
          <tr>
            <th>Particulars</th>
            <th>Qty</th>
            <th>Rate (₹)</th>
            <th>Amount</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const amount = (parseFloat(item.qty) || 0) * (parseFloat(item.rate) || 0)
            return (
              <tr key={item.id}>
                <td>
                  <input
                    placeholder="Item name"
                    value={item.name}
                    onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    min="1"
                    value={item.qty}
                    onChange={(e) => updateItem(item.id, 'qty', e.target.value)}
                    style={{ textAlign: 'center' }}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    placeholder="0.00"
                    value={item.rate}
                    onChange={(e) => updateItem(item.id, 'rate', e.target.value)}
                  />
                </td>
                <td className="amt-cell">₹{amount.toFixed(2)}</td>
                <td>
                  <button
                    className="del-btn"
                    onClick={() => removeRow(item.id)}
                    aria-label="Remove item"
                  >
                    ×
                  </button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <button className="add-btn" onClick={addRow}>
        + Add Item
      </button>
    </>
  )
}

export default ItemsTable