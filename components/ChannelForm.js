function ChannelForm({ channel, onClose }) {
  const [formData, setFormData] = React.useState({
    Name: channel?.Name || '',
    URL: channel?.URL || '',
    Description: channel?.Description || '',
    Logo: channel?.Logo || '',
    Category: channel?.Category || 'عامة',
    IsActive: channel?.IsActive ?? true
  });
  const [saving, setSaving] = React.useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      if (channel) {
        await trickleUpdateObject('channel', channel.id, formData);
      } else {
        await trickleCreateObject('channel', formData);
      }
      onClose();
    } catch (error) {
      alert('حدث خطأ في الحفظ');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <h3 className="text-xl font-bold mb-4">
        {channel ? 'تعديل القناة' : 'إضافة قناة جديدة'}
      </h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">اسم القناة *</label>
            <input
              type="text"
              value={formData.Name}
              onChange={(e) => setFormData({...formData, Name: e.target.value})}
              className="input-field"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">التصنيف *</label>
            <select
              value={formData.Category}
              onChange={(e) => setFormData({...formData, Category: e.target.value})}
              className="input-field"
            >
              <option>أخبار</option>
              <option>رياضة</option>
              <option>أفلام</option>
              <option>مسلسلات</option>
              <option>أطفال</option>
              <option>وثائقي</option>
              <option>موسيقى</option>
              <option>عامة</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">رابط البث *</label>
          <input
            type="url"
            value={formData.URL}
            onChange={(e) => setFormData({...formData, URL: e.target.value})}
            className="input-field"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">رابط الشعار</label>
          <input
            type="url"
            value={formData.Logo}
            onChange={(e) => setFormData({...formData, Logo: e.target.value})}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">الوصف</label>
          <textarea
            value={formData.Description}
            onChange={(e) => setFormData({...formData, Description: e.target.value})}
            className="input-field"
            rows="3"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={formData.IsActive}
            onChange={(e) => setFormData({...formData, IsActive: e.target.checked})}
            className="w-4 h-4"
          />
          <label className="text-sm">القناة نشطة</label>
        </div>

        <div className="flex gap-3">
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? 'جاري الحفظ...' : 'حفظ'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-3 border-2 border-[var(--border-color)] rounded-lg hover:bg-gray-50"
          >
            إلغاء
          </button>
        </div>
      </form>
    </div>
  );
}