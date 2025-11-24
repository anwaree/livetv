function ViewerHeader() {
  return (
    <header className="bg-white shadow-sm border-b border-[var(--border-color)]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--secondary-color)] flex items-center justify-center">
              <div className="icon-tv text-xl text-[var(--primary-color)]"></div>
            </div>
            <h1 className="text-2xl font-bold text-[var(--text-primary)]">
              بث القنوات المباشر
            </h1>
          </div>
          
          <a 
            href="admin.html"
            className="px-4 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--primary-color)] flex items-center gap-2"
          >
            <div className="icon-settings text-lg"></div>
            <span>لوحة التحكم</span>
          </a>
        </div>
      </div>
    </header>
  );
}