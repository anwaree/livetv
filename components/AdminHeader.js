function AdminHeader({ onLogout }) {
  return (
    <header className="bg-white shadow-sm border-b border-[var(--border-color)]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--secondary-color)] flex items-center justify-center">
              <div className="icon-shield text-xl text-[var(--primary-color)]"></div>
            </div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">
              لوحة التحكم
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <a 
              href="index.html"
              className="px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--primary-color)] flex items-center gap-2"
            >
              <div className="icon-tv text-lg"></div>
              <span>عرض القنوات</span>
            </a>
            <button 
              onClick={onLogout}
              className="px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg flex items-center gap-2"
            >
              <div className="icon-log-out text-lg"></div>
              <span>تسجيل الخروج</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}