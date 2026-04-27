// components/StatCard.js
export default function StatCard({ label, value, sub, accent = false }) {
  return (
    <div className={`rounded-2xl p-5 border transition-all duration-200 hover:shadow-card-hover
      ${accent
        ? 'bg-gradient-to-br from-purple-600 to-fuchsia-600 border-transparent text-white shadow-glow'
        : 'bg-white border-purple-100 shadow-card'
      }`}>
      <p className={`text-xs font-semibold uppercase tracking-widest mb-2 ${accent ? 'text-white/70' : 'text-ink/40'}`}>
        {label}
      </p>
      <p className={`font-display font-bold text-2xl sm:text-3xl ${accent ? 'text-white' : 'text-ink'}`}>
        {value}
      </p>
      {sub && (
        <p className={`text-xs mt-1 ${accent ? 'text-white/60' : 'text-ink/40'}`}>{sub}</p>
      )}
    </div>
  );
}
