function ChannelManager({ channels, onRefresh, loading }) {
  const [showForm, setShowForm] = React.useState(false);
  const [editingChannel, setEditingChannel] = React.useState(null);
  const [showM3U, setShowM3U] = React.useState(false);

  const handleEdit = (channel) => {
    setEditingChannel(channel);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('هل أنت متأكد من حذف هذه القناة؟')) {
      try {
        await trickleDeleteObject('channel', id);
        onRefresh();
      } catch (error) {
        alert('حدث خطأ في الحذف');
      }
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setEditingChannel(null);
    onRefresh();
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex gap-4 mb-6">
        <button 
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center gap-2"
        >
          <div className="icon-plus text-lg"></div>
          <span>إضافة قناة</span>
        </button>
        <button 
          onClick={() => setShowM3U(true)}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <div className="icon-upload text-lg"></div>
          <span>رفع ملف M3U</span>
        </button>
      </div>

      {(showForm || editingChannel) && (
        <ChannelForm 
          channel={editingChannel}
          onClose={handleFormClose}
        />
      )}

      {showM3U && (
        <M3UUploader 
          onClose={() => {
            setShowM3U(false);
            onRefresh();
          }}
        />
      )}

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-4 border-b border-[var(--border-color)]">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">
            إدارة القنوات ({channels.length})
          </h2>
        </div>

        {loading ? (
          <div className="p-8 text-center">
            <div className="icon-loader text-2xl text-[var(--primary-color)] animate-spin mx-auto"></div>
          </div>
        ) : channels.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-[var(--text-secondary)]">لا توجد قنوات</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500">الشعار</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500">الاسم</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500">التصنيف</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500">الحالة</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500">الإجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {channels.map(channel => (
                  <tr key={channel.id}>
                    <td className="px-6 py-4">
                      {channel.Logo && (
                        <img src={channel.Logo} alt="" className="w-10 h-10 rounded object-cover" />
                      )}
                    </td>
                    <td className="px-6 py-4 font-medium">{channel.Name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{channel.Category}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        channel.IsActive 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {channel.IsActive ? 'نشط' : 'غير نشط'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(channel)}
                          className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                        >
                          <div className="icon-edit text-lg"></div>
                        </button>
                        <button
                          onClick={() => handleDelete(channel.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded"
                        >
                          <div className="icon-trash-2 text-lg"></div>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
