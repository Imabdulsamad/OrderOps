// components/Label.js
import { X, Printer } from 'lucide-react';

export default function Label({ order, onClose }) {
  if (!order) return null;

  function handlePrint() {
    window.print();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-up">
        {/* Modal header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-purple-100">
          <h3 className="font-display font-semibold text-ink text-sm">Shipping Label Preview</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-medium
                hover:bg-purple-700 transition-colors shadow-glow"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-ink/40 hover:bg-purple-50 hover:text-ink transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* The label itself — this is what prints */}
        <div id="print-label" className="m-5 font-mono text-[11px] leading-relaxed text-ink border-2 border-dashed border-ink/20 rounded-xl p-5 bg-gray-50">
          <div className="text-center mb-3">
            <div className="font-display font-bold text-base tracking-widest text-ink uppercase">
              HOBBY HEAVEN
            </div>
            <div className="text-[9px] tracking-[0.2em] text-ink/50 uppercase">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</div>
          </div>

          <div className="mb-3">
            <span className="font-bold">Order ID:</span> {order.orderId}
          </div>

          <div className="mb-3">
            <div className="font-bold underline mb-1">Customer</div>
            <div>Name: {order.customerName}</div>
            <div>Phone: {order.phone}</div>
          </div>

          <div className="mb-3">
            <div className="font-bold underline mb-1">Address</div>
            <div className="whitespace-pre-wrap">{order.address}</div>
          </div>

          <div className="mb-3">
            <div className="font-bold underline mb-1">Product</div>
            <div>{order.productName} (Qty: {order.quantity || 1})</div>
          </div>

          <div className="mb-3">
            <div className="font-bold underline mb-1">Cash on Delivery</div>
            <div className="text-base font-bold">Rs. {order.price?.toLocaleString()}</div>
          </div>

          <div className="text-[9px] tracking-[0.2em] text-ink/50 uppercase text-center mt-3">
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          </div>
          <div className="text-center text-[10px] font-bold tracking-widest mt-1">
            ⚠ HANDLE WITH CARE ⚠
          </div>
          <div className="text-[9px] tracking-[0.2em] text-ink/50 uppercase text-center mt-1">
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          </div>

          {/* Date stamp */}
          <div className="mt-2 text-[9px] text-ink/40 text-right">
            {new Date(order.createdAt).toLocaleDateString('en-PK', {
              day: '2-digit', month: 'short', year: 'numeric'
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
