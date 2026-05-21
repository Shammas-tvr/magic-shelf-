import { useState } from 'react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'
import BillForm from './components/BillForm'
import InvoicePreview from './components/InvoicePreview'

const MONTHS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC']

function generateBillNumber() {
  const today = new Date()
  const dd = String(today.getDate()).padStart(2, '0')
  const mon = MONTHS[today.getMonth()]
  const yy = String(today.getFullYear()).slice(-2)
  const lastDate = localStorage.getItem('ms_last_date') || ''
  const todayKey = `${dd}${mon}${yy}`
  let count
  if (lastDate !== todayKey) {
    count = 1
    localStorage.setItem('ms_last_date', todayKey)
    localStorage.setItem('ms_bill_counter', '1')
  } else {
    count = parseInt(localStorage.getItem('ms_bill_counter') || '1')
  }
  return `MS-${String(count).padStart(3, '0')}-${dd}${mon}${yy}`
}

function incrementBillNumber() {
  const current = parseInt(localStorage.getItem('ms_bill_counter') || '1')
  const next = current + 1
  localStorage.setItem('ms_bill_counter', String(next))
  const today = new Date()
  const dd = String(today.getDate()).padStart(2, '0')
  const mon = MONTHS[today.getMonth()]
  const yy = String(today.getFullYear()).slice(-2)
  return `MS-${String(next).padStart(3, '0')}-${dd}${mon}${yy}`
}

function getToday() {
  return new Date().toISOString().split('T')[0]
}

function freshBillInfo() {
  return {
    billNo: generateBillNumber(),
    date: getToday(),
    customerName: '',
    gstRate: 12,
    discount: 0,
  }
}

function App() {
  const [billInfo, setBillInfo] = useState(freshBillInfo)
  const [items, setItems] = useState([
    { id: 1, name: '', qty: 1, rate: '' },
    { id: 2, name: '', qty: 1, rate: '' },
  ])
  const [saving, setSaving] = useState(false)

  // Printer state — null means not selected yet
  const [selectedPrinter, setSelectedPrinter] = useState(
    localStorage.getItem('ms_printer') || null
  )
  const [showPrinterDialog, setShowPrinterDialog] = useState(false)
  const [printerList, setPrinterList] = useState([])

  const subtotal = items.reduce(
    (sum, i) => sum + (parseFloat(i.qty) || 0) * (parseFloat(i.rate) || 0), 0
  )
  const discountAmount = parseFloat(billInfo.discount) || 0
  const afterDiscount = Math.max(0, subtotal - discountAmount)
  const gstAmount = afterDiscount * (billInfo.gstRate / 100)
  const grandTotal = afterDiscount + gstAmount
  const totals = { subtotal, discountAmount, afterDiscount, gstAmount, grandTotal }

  const generateFileName = () => {
    const d = new Date()
    const dateStr = d.toLocaleDateString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric'
    }).replace(/ /g, '')
    const customer = billInfo.customerName.trim().replace(/\s+/g, '_') || 'Customer'
    return `${billInfo.billNo}_${customer}_${dateStr}.pdf`
  }

  const captureAndSave = async () => {
    const element = document.getElementById('printable-invoice')
    if (!element) return null
    setSaving(true)
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff'
      })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      const pdfBase64 = pdf.output('datauristring')
      const fileName = generateFileName()
      const result = await window.electronAPI.savePDF({ pdfBase64, fileName })
      setSaving(false)
      return result
    } catch (err) {
      setSaving(false)
      console.error(err)
      return null
    }
  }

  const resetForm = () => {
    const nextBillNo = incrementBillNumber()
    setBillInfo({
      billNo: nextBillNo,
      date: getToday(),
      customerName: '',
      gstRate: 12,
      discount: 0,
    })
    setItems([
      { id: 1, name: '', qty: 1, rate: '' },
      { id: 2, name: '', qty: 1, rate: '' },
    ])
  }

  const handleSavePDF = async () => {
    const result = await captureAndSave()
    if (result?.success) {
      alert(`✅ Invoice saved!\n\nLocation: ${result.filePath}`)
      resetForm()
    } else {
      alert('❌ Failed to save. Please try again.')
    }
  }

  const doPrint = async (printerName) => {
    await captureAndSave()
    const result = await window.electronAPI.silentPrint(printerName)
    if (!result.success) {
      alert('⚠️ Print failed!\n\nYour invoice has been saved to Desktop/Invoices folder.')
    }
    resetForm()
  }

  const handlePrint = async () => {
    // If printer already selected — print directly, no dialog
    if (selectedPrinter) {
      await doPrint(selectedPrinter)
      return
    }

    // First time — show printer selection dialog
    setSaving(true)
    const printers = await window.electronAPI.getPrinters()
    setSaving(false)

    if (printers.length === 0) {
      alert('⚠️ No printer found!\n\nPlease connect a printer and try again.')
      return
    }

    setPrinterList(printers)
    setShowPrinterDialog(true)
  }

  const handlePrinterSelect = async (printerName) => {
    // Save printer choice permanently
    localStorage.setItem('ms_printer', printerName)
    setSelectedPrinter(printerName)
    setShowPrinterDialog(false)
    await doPrint(printerName)
  }

  return (
    <div className="app">
      {/* Printer selection dialog — shows only first time */}
      {showPrinterDialog && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.5)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div style={{
            background: '#fff', borderRadius: 12, padding: '2rem',
            minWidth: 340, boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
          }}>
            <h3 style={{ color: '#1a5276', marginBottom: '0.5rem', fontSize: 16 }}>
              🖨 Select Your Printer
            </h3>
            <p style={{ color: '#666', fontSize: 12, marginBottom: '1rem' }}>
              This is a one-time selection. Future prints will go directly to this printer.
            </p>
            {printerList.map((printer) => (
              <button
                key={printer.name}
                onClick={() => handlePrinterSelect(printer.name)}
                style={{
                  display: 'block', width: '100%', padding: '10px 14px',
                  marginBottom: 8, background: '#f0f8ff',
                  border: '1.5px solid #b8d9f0', borderRadius: 8,
                  color: '#1a5276', fontWeight: 600, fontSize: 13,
                  cursor: 'pointer', textAlign: 'left'
                }}
              >
                🖨 {printer.name}
                {printer.isDefault && (
                  <span style={{
                    marginLeft: 8, fontSize: 10, background: '#1a7ab8',
                    color: '#fff', padding: '2px 8px', borderRadius: 10
                  }}>Default</span>
                )}
              </button>
            ))}
            <button
              onClick={() => setShowPrinterDialog(false)}
              style={{
                width: '100%', padding: '8px', marginTop: 4,
                background: 'none', border: '1px solid #ddd',
                borderRadius: 8, color: '#888', cursor: 'pointer', fontSize: 13
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="left-col">
        <BillForm
          billInfo={billInfo}
          setBillInfo={setBillInfo}
          items={items}
          setItems={setItems}
          totals={totals}
          onPrint={handlePrint}
          onSavePDF={handleSavePDF}
          saving={saving}
          selectedPrinter={selectedPrinter}
          onChangePrinter={() => {
            localStorage.removeItem('ms_printer')
            setSelectedPrinter(null)
          }}
        />
      </div>
      <InvoicePreview billInfo={billInfo} items={items} totals={totals} />
    </div>
  )
}

export default App