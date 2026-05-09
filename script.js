const rows = document.querySelectorAll('.phone-row i, .budget-panel i')

for (const row of rows) {
  const width = row.style.getPropertyValue('--w')
  row.style.setProperty('--w', '0%')
  window.setTimeout(() => row.style.setProperty('--w', width), 180)
}
