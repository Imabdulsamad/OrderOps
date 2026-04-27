// pages/orders.js
import { useState, useEffect, useCallback } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import OrderTable from '../components/OrderTable';
import Label from '../components/Label';
import StatCard from '../components/StatCard';
import { getOrders } from '../lib/firebase';
import { downloadExcel } from '../lib/exportExcel';
import { RefreshCw, Download, ChevronDown, Loader2, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';

const EXPORT_RANGES = [
  { key: 'all',     label: 'All Time' },
  { key: 'monthly', label: 'This Month' },
  { key: 'weekly',  label: 'This Week' },
  { key: 'daily',   label: 'Today' },
];

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [printOrder, setPrintOrder] = useState(null);
  const [exportOpen, setExportOpen] = useState(false);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to load orders. Check Firebase config.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // ── Stats calculations ──
  const totalRevenue = orders.reduce((s, o) => s + Number(o.price || 0), 0);
  const today = new Date().toDateString();
  const todayOrders = orders.filter((o) => new Date(o.createdAt).toDateString() === today);
  const monthOrders = orders.filter((o) => {
    const d = new Date(o.createdAt);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });
  const pendingCount = orders.filter((o) => o.status === 'Pending').length;

  function handleExport(range) {
    if (orders.length === 0) {
      toast.error('No orders to export');
      return;
    }
    downloadExcel(orders, range);
    toast.success(`Excel downloaded (${EXPORT_RANGES.find(r => r.key === range)?.label})`);
    setExportOpen(false);
  }

  return (
    <>
      <Head>
        <title>Orders Dashboard — Hobby Heaven</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-surface">
        <Navbar />

        {/* Label print modal */}
        {printOrder && (
          <Label order={printOrder} onClose={() => setPrintOrder(null)} />
        )}

        <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">

          {/* Page header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
            <div>
              <h1 className="font-display font-bold text-2xl sm:text-3xl text-ink">
                Orders Dashboard
              </h1>
              <p className="text-ink/50 text-sm mt-1 flex items-center gap-1.5">
                <TrendingUp className="w-3.5 h-3.5" />
                {orders.length} total orders · Rs. {totalRevenue.toLocaleString()} revenue
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Refresh */}
              <button
                onClick={fetchOrders}
                disabled={loading}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white border border-purple-200 text-ink/60
                  text-sm font-medium hover:border-purple-400 hover:text-purple-700 transition-all disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>

              {/* Export dropdown */}
              <div className="relative">
                <button
                  onClick={() => setExportOpen((v) => !v)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600
                    text-white text-sm font-semibold shadow-glow hover:shadow-glow-lg transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Export Excel</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${exportOpen ? 'rotate-180' : ''}`} />
                </button>

                {exportOpen && (
                  <div className="absolute right-0 top-full mt-2 w-44 bg-white rounded-xl border border-purple-100 shadow-card-hover z-20 overflow-hidden animate-slide-up">
                    {EXPORT_RANGES.map(({ key, label }) => (
                      <button
                        key={key}
                        onClick={() => handleExport(key)}
                        className="w-full text-left px-4 py-3 text-sm text-ink/70 hover:bg-purple-50 hover:text-purple-700
                          font-medium transition-colors border-b border-purple-50 last:border-0"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-slide-up">
            <StatCard
              label="Total Orders"
              value={orders.length}
              sub="All time"
              accent
            />
            <StatCard
              label="Revenue"
              value={`Rs. ${totalRevenue >= 1000 ? (totalRevenue / 1000).toFixed(1) + 'k' : totalRevenue.toLocaleString()}`}
              sub="COD collected"
            />
            <StatCard
              label="This Month"
              value={monthOrders.length}
              sub={`Rs. ${monthOrders.reduce((s, o) => s + Number(o.price || 0), 0).toLocaleString()}`}
            />
            <StatCard
              label="Pending"
              value={pendingCount}
              sub={`${todayOrders.length} today`}
            />
          </div>

          {/* Table section */}
          <div className="animate-slide-up" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center gap-2 mb-4">
              <h2 className="font-display font-semibold text-ink text-lg">All Orders</h2>
              {loading && <Loader2 className="w-4 h-4 text-purple-400 animate-spin" />}
            </div>

            {loading && orders.length === 0 ? (
              <div className="flex items-center justify-center py-20 bg-white rounded-2xl border border-purple-100">
                <div className="text-center space-y-2">
                  <Loader2 className="w-8 h-8 text-purple-400 animate-spin mx-auto" />
                  <p className="text-sm text-ink/40 font-medium">Loading orders…</p>
                </div>
              </div>
            ) : (
              <OrderTable
                orders={orders}
                onPrintLabel={setPrintOrder}
                onRefresh={fetchOrders}
              />
            )}
          </div>
        </main>

        {/* Click outside to close export dropdown */}
        {exportOpen && (
          <div className="fixed inset-0 z-10" onClick={() => setExportOpen(false)} />
        )}
      </div>
    </>
  );
}
