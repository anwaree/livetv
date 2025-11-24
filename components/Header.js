function Header({ onAddClick }) {
  try {
    return (
      <header 
        className="bg-white shadow-sm border-b border-[var(--border-color)]"
        data-name="header"
        data-file="components/Header.js"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[var(--secondary-color)] flex items-center justify-center">
                <div className="icon-tv text-xl text-[var(--primary-color)]"></div>
              </div>
              <h1 className="text-2xl font-bold text-[var(--text-primary)]">
                أداة بث القنوات
              </h1>
            </div>
            
            <button 
              onClick={onAddClick}
              className="btn-primary flex items-center gap-2"
            >
              <div className="icon-plus text-lg"></div>
              <span>إضافة قناة</span>
            </button>
          </div>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}