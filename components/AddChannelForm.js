function AddChannelForm({ onAdd, onCancel }) {
  try {
    const [name, setName] = React.useState('');
    const [url, setUrl] = React.useState('');
    const [description, setDescription] = React.useState('');

    const handleSubmit = (e) => {
      e.preventDefault();
      if (name.trim() && url.trim()) {
        onAdd({ name, url, description });
        setName('');
        setUrl('');
        setDescription('');
      }
    };

    return (
      <div 
        className="bg-white rounded-xl shadow-lg p-6"
        data-name="add-channel-form"
        data-file="components/AddChannelForm.js"
      >
        <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <div className="icon-plus-circle text-xl"></div>
          <span>إضافة قناة جديدة</span>
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
              اسم القناة *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: قناة الأخبار"
              className="input-field"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
              رابط البث *
            </label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com/stream.m3u8"
              className="input-field"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
              وصف القناة (اختياري)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="وصف مختصر للقناة"
              className="input-field resize-none"
              rows="3"
            />
          </div>
          
          <div className="flex gap-3">
            <button type="submit" className="btn-primary flex-1">
              إضافة
            </button>
            <button 
              type="button"
              onClick={onCancel}
              className="px-6 py-3 border-2 border-[var(--border-color)] rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    );
  } catch (error) {
    console.error('AddChannelForm component error:', error);
    return null;
  }
}