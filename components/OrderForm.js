// components/OrderForm.js
import { useState } from 'react';
import { addOrder, generateOrderId } from '../lib/firebase';
import toast from 'react-hot-toast';
import { User, Phone, MapPin, ShoppingBag, Hash, Banknote, Loader2 } from 'lucide-react';

const FIELD_CONFIG = [
  {
    id: 'customerName',
    label: 'Customer Name',
    placeholder: 'e.g. Ali Khan',
    type: 'text',
    icon: User,
    required: true,
    col: 'half',
  },
  {
    id: 'phone',
    label: 'Phone Number',
    placeholder: 'e.g. 03001234567',
    type: 'tel',
    icon: Phone,
    required: true,
    col: 'half',
    pattern: '[0-9]{10,11}',
  },
  {
    id: 'address',
    label: 'Full Address',
    placeholder: 'House #, Street, Area, City',
    type: 'textarea',
    icon: MapPin,
    required: true,
    col: 'full',
    rows: 2,
  },
  {
    id: 'productName',
    label: 'Product Name',
    placeholder: 'e.g. Sticker Pack',
    type: 'text',
    icon: ShoppingBag,
    required: true,
    col: 'half',
  },
  {
    id: 'quantity',
    label: 'Quantity',
    placeholder: '1',
    type: 'number',
    icon: Hash,
    required: false,
    col: 'quarter',
    min: 1,
  },
  {
    id: 'price',
    label: 'COD Amount (Rs.)',
    placeholder: 'e.g. 250',
    type: 'number',
    icon: Banknote,
    required: true,
    col: 'quarter',
    min: 0,
  },
];

const emptyForm = {
  customerName: '',
  phone: '',
  address: '',
  productName: '',
  quantity: '',
  price: '',
};

export default function OrderForm({ onOrderAdded }) {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.customerName.trim()) e.customerName = 'Required';
    if (!form.phone.trim()) e.phone = 'Required';
    else if (!/^03\d{9}$/.test(form.phone.trim())) e.phone = 'Use format: 03XXXXXXXXX';
    if (!form.address.trim()) e.address = 'Required';
    if (!form.productName.trim()) e.productName = 'Required';
    if (!form.price) e.price = 'Required';
    else if (Number(form.price) < 0) e.price = 'Must be ≥ 0';
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    try {
      const orderId = await generateOrderId();
      await addOrder({
        orderId,
        customerName: form.customerName.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
        productName: form.productName.trim(),
        quantity: Number(form.quantity) || 1,
        price: Number(form.price),
      });
      toast.success(`Order ${orderId} created!`);
      setForm(emptyForm);
      setErrors({});
      onOrderAdded?.();
    } catch (err) {
      console.error(err);
      toast.error('Failed to save order. Check Firebase config.');
    } finally {
      setLoading(false);
    }
  }

  function handleChange(id, value) {
    setForm((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors((prev) => { const n = { ...prev }; delete n[id]; return n; });
  }

  const colClass = {
    full: 'col-span-2',
    half: 'col-span-2 sm:col-span-1',
    quarter: 'col-span-1',
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-2 gap-4">
        {FIELD_CONFIG.map(({ id, label, placeholder, type, icon: Icon, required, col, rows, min, pattern }) => (
          <div key={id} className={colClass[col]}>
            <label className="block text-xs font-semibold text-ink/60 uppercase tracking-widest mb-1.5">
              {label} {required && <span className="text-fuchsia-500">*</span>}
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none text-purple-400">
                <Icon className="w-4 h-4" />
              </div>
              {type === 'textarea' ? (
                <textarea
                  value={form[id]}
                  onChange={(e) => handleChange(id, e.target.value)}
                  placeholder={placeholder}
                  rows={rows || 2}
                  className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-sm resize-none transition-all duration-200
                    bg-white font-body placeholder:text-ink/25
                    ${errors[id]
                      ? 'border-red-400 bg-red-50/30'
                      : 'border-purple-200 hover:border-purple-300 focus:border-purple-500'
                    }`}
                />
              ) : (
                <input
                  type={type}
                  value={form[id]}
                  onChange={(e) => handleChange(id, e.target.value)}
                  placeholder={placeholder}
                  min={min}
                  pattern={pattern}
                  className={`w-full pl-9 pr-3 py-2.5 rounded-xl border text-sm transition-all duration-200
                    bg-white font-body placeholder:text-ink/25
                    ${errors[id]
                      ? 'border-red-400 bg-red-50/30'
                      : 'border-purple-200 hover:border-purple-300 focus:border-purple-500'
                    }`}
                />
              )}
            </div>
            {errors[id] && (
              <p className="mt-1 text-xs text-red-500 font-medium">{errors[id]}</p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6">
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2.5 py-3 px-6 rounded-xl
            bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white font-display font-semibold
            text-sm tracking-wide shadow-glow hover:shadow-glow-lg hover:from-purple-700 hover:to-fuchsia-700
            transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99]"
        >
          {loading ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Saving Order…</>
          ) : (
            '+ Create Order'
          )}
        </button>
      </div>
    </form>
  );
}
