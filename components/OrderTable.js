// components/OrderTable.js
import { useState } from 'react';
import { updateOrderStatus } from '../lib/firebase';
import toast from 'react-hot-toast';
import { Printer, ChevronDown, Search, Package2 } from 'lucide-react';

const STATUSES = ['Pending', 'Shipped', 'Delivered'];

const badgeClass = {
  Pending:   'badge-pending',
  Shipped:   'badge-shipped',
  Delivered: 'badge-delivered',
};

const dotClass = {
  Pending:   'bg-fuchsia-400',
  Shipped:   'bg-blue-400',
  Delivered: 'bg-green-400',
};

export default function OrderTable({ orders, onPrintLabel, onRefresh }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [updating, setUpdating] = useState(null);

  const filtered = orders.filter((o) => {
    const matchesSearch =
      o.customerName?.toLowerCase().includes(search.toLowerCase()) ||
      o.orderId?.toLowerCase().includes(search.toLowerCase()) ||
      o.phone?.includes(search);
    const matchesStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  async function handleStatusChange(order, newStatus) {
    setUpdating(order.id);
    try {
      await updateOrderStatus(order.id, newStatus);
      toast.success(`${order.orderId} → ${newStatus}`);
      onRefresh?.();
    } catch {
      toast.error('Update failed');
    } finally {
      setUpdating(null);
    }
  }

  return (
    <div className="space-y-4">
      {/* Filters bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by name, order ID or phone…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-purple-200 bg-white text-sm
              placeholder:text-ink/30 focus:border-purple-500 transition-colors"
          />
        </div>

        {/* Status filter */}
        <div className="flex gap-1.5 flex-wrap">
          {['All', ...STATUSES].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-150
                ${statusFilter === s
                  ? 'bg-purple-600 text-white shadow-glow'
                  : 'bg-white border border-purple-200 text-ink/60 hover:border-purple-400 hover:text-purple-700'
                }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-purple-100">
          <Package2 className="w-10 h-10 text-purple-200 mx-auto mb-3" />
          <p className="text-ink/40 text-sm font-medium">No orders found</p>
          <p className="text-ink/25 text-xs mt-1">Try adjusting filters or add a new order</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-purple-100 shadow-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white">
                {['Order ID', 'Customer', 'Phone', 'Product', 'Price', 'Date', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-4 py-3.5 text-left text-xs font-semibold tracking-wider whitespace-nowrap first:rounded-tl-2xl last:rounded-tr-2xl">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-purple-50 bg-white">
              {filtered.map((order, idx) => (
                <tr
                  key={order.id}
                  className="hover:bg-purple-50/50 transition-colors group animate-slide-in"
                  style={{ animationDelay: `${idx * 30}ms` }}
                >
                  <td className="px-4 py-3.5 font-mono font-medium text-purple-700 whitespace-nowrap">
                    {order.orderId}
                  </td>
                  <td className="px-4 py-3.5 font-medium text-ink whitespace-nowrap">
                    {order.customerName}
                  </td>
                  <td className="px-4 py-3.5 text-ink/60 font-mono text-xs whitespace-nowrap">
                    {order.phone}
                  </td>
                  <td className="px-4 py-3.5 text-ink/70 max-w-[150px] truncate" title={order.productName}>
                    {order.productName}
                    <span className="ml-1 text-xs text-ink/40">×{order.quantity || 1}</span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-ink whitespace-nowrap">
                    Rs. {Number(order.price).toLocaleString()}
                  </td>
                  <td className="px-4 py-3.5 text-ink/50 text-xs whitespace-nowrap">
                    {new Date(order.createdAt).toLocaleDateString('en-PK', {
                      day: '2-digit', month: 'short'
                    })}
                  </td>
                  <td className="px-4 py-3.5">
                    {/* Status dropdown */}
                    <div className="relative inline-flex items-center">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order, e.target.value)}
                        disabled={updating === order.id}
                        className={`appearance-none pl-6 pr-7 py-1.5 rounded-full text-xs font-semibold cursor-pointer
                          transition-all border ${badgeClass[order.status]}
                          focus:ring-0 disabled:opacity-50 disabled:cursor-wait`}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <span className={`absolute left-2 w-2 h-2 rounded-full ${dotClass[order.status]}`} />
                      <ChevronDown className="absolute right-2 w-3 h-3 pointer-events-none opacity-50" />
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      onClick={() => onPrintLabel(order)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-50 border border-purple-200
                        text-purple-700 text-xs font-medium hover:bg-purple-600 hover:text-white hover:border-purple-600
                        transition-all duration-150 group-hover:shadow-sm whitespace-nowrap"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Label
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <p className="text-right text-xs text-ink/40">
        Showing {filtered.length} of {orders.length} orders
      </p>
    </div>
  );
}
