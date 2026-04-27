// lib/exportExcel.js
import * as XLSX from 'xlsx';

/**
 * Filter orders by a date range relative to today.
 * @param {Array} orders  - All order objects
 * @param {'daily'|'weekly'|'monthly'|'all'} range
 */
function filterByRange(orders, range) {
  const now = new Date();
  return orders.filter((o) => {
    const created = new Date(o.createdAt);
    if (range === 'daily') {
      return created.toDateString() === now.toDateString();
    }
    if (range === 'weekly') {
      const weekAgo = new Date(now);
      weekAgo.setDate(now.getDate() - 7);
      return created >= weekAgo;
    }
    if (range === 'monthly') {
      return (
        created.getMonth() === now.getMonth() &&
        created.getFullYear() === now.getFullYear()
      );
    }
    return true; // 'all'
  });
}

/**
 * Map an order object to a flat row for the spreadsheet.
 */
function toRow(o) {
  return {
    'Order ID': o.orderId,
    'Customer Name': o.customerName,
    'Phone': o.phone,
    'Address': o.address,
    'Product': o.productName,
    'Quantity': o.quantity || 1,
    'Price (Rs.)': o.price,
    'Status': o.status,
    'Date': new Date(o.createdAt).toLocaleDateString('en-PK'),
    'Time': new Date(o.createdAt).toLocaleTimeString('en-PK'),
  };
}

/**
 * Build and download an Excel workbook with four sheets:
 * All Orders, Monthly, Weekly, Daily.
 *
 * @param {Array}  orders  - Full orders array from Firestore
 * @param {'daily'|'weekly'|'monthly'|'all'} range - Which sheet to focus on
 */
export function downloadExcel(orders, range = 'all') {
  const wb = XLSX.utils.book_new();

  const ranges = [
    { key: 'all', label: 'All Orders' },
    { key: 'monthly', label: 'Monthly' },
    { key: 'weekly', label: 'Weekly' },
    { key: 'daily', label: 'Daily' },
  ];

  ranges.forEach(({ key, label }) => {
    const filtered = filterByRange(orders, key);
    const rows = filtered.map(toRow);

    // Always add at least an empty sheet so headers show
    const ws = XLSX.utils.json_to_sheet(rows.length ? rows : [toRow({
      orderId: '', customerName: '', phone: '', address: '',
      productName: '', quantity: '', price: '', status: '',
      createdAt: new Date().toISOString(),
    })]);

    // Column widths for readability
    ws['!cols'] = [
      { wch: 10 }, { wch: 20 }, { wch: 16 }, { wch: 36 },
      { wch: 24 }, { wch: 10 }, { wch: 12 }, { wch: 12 },
      { wch: 14 }, { wch: 12 },
    ];

    XLSX.utils.book_append_sheet(wb, ws, label);
  });

  // Summary sheet
  const summaryData = ranges.map(({ key, label }) => ({
    Period: label,
    'Total Orders': filterByRange(orders, key).length,
    'Total Revenue (Rs.)': filterByRange(orders, key)
      .reduce((acc, o) => acc + Number(o.price || 0), 0),
    'Pending': filterByRange(orders, key).filter((o) => o.status === 'Pending').length,
    'Shipped': filterByRange(orders, key).filter((o) => o.status === 'Shipped').length,
    'Delivered': filterByRange(orders, key).filter((o) => o.status === 'Delivered').length,
  }));
  const summaryWs = XLSX.utils.json_to_sheet(summaryData);
  summaryWs['!cols'] = [{ wch: 14 }, { wch: 14 }, { wch: 22 }, { wch: 10 }, { wch: 10 }, { wch: 12 }];
  XLSX.utils.book_append_sheet(wb, summaryWs, 'Summary');

  const filename = `HobbyHeaven_Orders_${new Date().toISOString().slice(0, 10)}.xlsx`;
  XLSX.writeFile(wb, filename);
}
