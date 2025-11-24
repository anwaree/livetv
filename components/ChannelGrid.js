function ChannelGrid({ channels, currentChannel, onSelect, loading }) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 text-center">
        <div className="icon-loader text-2xl text-[var(--primary-color)] animate-spin mx-auto"></div>
        <p className="mt-4 text-[var(--text-secondary)]">جاري التحميل...</p>
      </div>
    );
  }

  if (channels.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--secondary-color)] flex items-center justify-center">
          <div className="icon-inbox text-2xl text-[var(--primary-color)]"></div>
        </div>
        <p className="text-[var(--text-secondary)]">لا توجد قنوات متاحة</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-4">
      <h3 className="text-lg font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
        <div className="icon-list text-lg"></div>
        <span>القنوات المتاحة ({channels.length})</span>
      </h3>
      
      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {channels.map(channel => (
          <div
            key={channel.id}
            onClick={() => onSelect(channel)}
            className={`channel-card ${currentChannel?.id === channel.id ? 'channel-card-active' : ''}`}
          >
            <div className="flex items-center gap-3">
              {channel.Logo && (
                <img 
                  src={channel.Logo} 
                  alt={channel.Name}
                  className="w-12 h-12 rounded-lg object-cover"
                />
              )}
              <div className="flex-1">
                <h4 className="font-semibold text-[var(--text-primary)]">
                  {channel.Name}
                </h4>
                <p className="text-xs text-[var(--text-secondary)]">
                  {channel.Category}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}