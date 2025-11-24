function VideoPlayer({ channel }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {channel ? (
        <div>
          <div className="aspect-video bg-black relative">
            <video
              key={channel.id}
              className="w-full h-full"
              controls
              autoPlay
              src={channel.URL}
            >
              متصفحك لا يدعم عرض الفيديو
            </video>
          </div>
          
          <div className="p-6">
            <div className="flex items-start gap-4">
              {channel.Logo && (
                <img 
                  src={channel.Logo} 
                  alt={channel.Name}
                  className="w-16 h-16 rounded-lg object-cover"
                />
              )}
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
                  {channel.Name}
                </h2>
                {channel.Description && (
                  <p className="text-[var(--text-secondary)]">
                    {channel.Description}
                  </p>
                )}
                <div className="mt-2">
                  <span className="inline-block px-3 py-1 bg-[var(--secondary-color)] text-[var(--primary-color)] rounded-full text-sm font-medium">
                    {channel.Category}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="aspect-video bg-gradient-to-br from-[var(--secondary-color)] to-white flex items-center justify-center">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white flex items-center justify-center">
              <div className="icon-tv text-4xl text-[var(--primary-color)]"></div>
            </div>
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              اختر قناة للبدء
            </h3>
            <p className="text-[var(--text-secondary)]">
              اختر قناة من القائمة لبدء المشاهدة
            </p>
          </div>
        </div>
      )}
    </div>
  );
}