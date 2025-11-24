function M3UUploader({ onClose }) {
  const [file, setFile] = React.useState(null);
  const [uploading, setUploading] = React.useState(false);
  const [progress, setProgress] = React.useState('');

  const parseM3U = (content) => {
    const lines = content.split('\n');
    const channels = [];
    let currentChannel = {};

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      if (line.startsWith('#EXTINF:')) {
        const nameMatch = line.match(/,(.+)$/);
        const logoMatch = line.match(/tvg-logo="([^"]+)"/);
        const groupMatch = line.match(/group-title="([^"]+)"/);
        
        currentChannel = {
          Name: nameMatch ? nameMatch[1].trim() : 'قناة',
          Logo: logoMatch ? logoMatch[1] : '',
          Category: groupMatch ? groupMatch[1] : 'عامة',
          Description: '',
          IsActive: true
        };
      } else if (line && !line.startsWith('#') && currentChannel.Name) {
        currentChannel.URL = line;
        channels.push(currentChannel);
        currentChannel = {};
      }
    }
    
    return channels;
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setUploading(true);
    setProgress('جاري قراءة الملف...');
    
    try {
      const content = await file.text();
      const channels = parseM3U(content);
      
      setProgress(`تم العثور على ${channels.length} قناة، جاري الرفع...`);
      
      for (let i = 0; i < channels.length; i++) {
        await trickleCreateObject('channel', channels[i]);
        setProgress(`تم رفع ${i + 1} من ${channels.length} قناة`);
      }
      
      alert('تم رفع القنوات بنجاح');
      onClose();
    } catch (error) {
      alert('حدث خطأ في رفع الملف');
      console.error(error);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
      <h3 className="text-xl font-bold mb-4">رفع ملف M3U</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            اختر ملف M3U أو M3U8
          </label>
          <input
            type="file"
            accept=".m3u,.m3u8"
            onChange={(e) => setFile(e.target.files[0])}
            className="input-field"
          />
        </div>

        {progress && (
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-blue-800">{progress}</p>
          </div>
        )}

        <div className="flex gap-3">
          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            className="btn-primary"
          >
            {uploading ? 'جاري الرفع...' : 'رفع الملف'}
          </button>
          <button
            onClick={onClose}
            disabled={uploading}
            className="px-6 py-3 border-2 border-[var(--border-color)] rounded-lg hover:bg-gray-50"
          >
            إلغاء
          </button>
        </div>
      </div>
    </div>
  );
}