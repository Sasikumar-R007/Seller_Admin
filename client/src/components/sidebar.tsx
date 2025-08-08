import { Link, useLocation } from 'wouter';
import { BarChart3, Box, ChartBar, Store } from 'lucide-react';

export function Sidebar() {
  const [location] = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: BarChart3 },
    { path: '/products', label: 'Products Management', icon: Box },
    { path: '/analytics', label: 'Analytics', icon: ChartBar },
  ];

  return (
    <div className="w-64 bg-slate-800 text-white flex-shrink-0 flex flex-col h-screen">
      {/* Header */}
      <div className="p-6 border-b border-slate-700">
        <h1 className="text-xl font-bold text-white">
          <Store className="inline mr-2 w-6 h-6 text-blue-400" />
          Admin Panel
        </h1>
      </div>

      {/* Navigation */}
      <nav className="mt-6 flex-1">
        <div className="px-6 mb-6">
          <p className="text-slate-400 text-xs uppercase tracking-wide font-semibold">
            Main Menu
          </p>
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.path;

          return (
            <Link key={item.path} href={item.path}>
              <div
                className={`nav-item flex items-center px-6 py-3 text-slate-300 hover:bg-slate-700 hover:text-white transition-colors cursor-pointer ${
                  isActive ? 'active bg-slate-700 text-white' : ''
                }`}
              >
                <Icon className="mr-3 w-5 h-5" />
                {item.label}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Profile Section */}
      <div className="p-6 border-t border-slate-700">
        <div className="flex items-center">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=150&h=150"
            alt="Admin profile"
            className="w-10 h-10 rounded-full"
          />
          <div className="ml-3">
            <p className="text-sm font-medium text-white">Admin User</p>
            <p className="text-xs text-slate-400">admin@company.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
