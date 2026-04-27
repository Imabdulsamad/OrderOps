// components/Navbar.js
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Package, LayoutDashboard, PlusCircle } from 'lucide-react';

export default function Navbar() {
  const { pathname } = useRouter();

  const links = [
    { href: '/', label: 'New Order', icon: PlusCircle },
    { href: '/orders', label: 'Dashboard', icon: LayoutDashboard },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-purple-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-600 to-fuchsia-600 flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-shadow">
              <Package className="w-5 h-5 text-white" />
            </div>
            <div className="leading-none">
              <p className="font-display font-800 text-sm text-ink tracking-wide">HOBBY HEAVEN</p>
              <p className="text-[10px] text-purple-500 font-mono tracking-widest uppercase">Order System</p>
            </div>
          </Link>

          {/* Nav links */}
          <nav className="flex items-center gap-1">
            {links.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200
                    ${active
                      ? 'bg-purple-600 text-white shadow-glow'
                      : 'text-ink/70 hover:bg-purple-50 hover:text-purple-700'
                    }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
