function ChannelList({ channels, currentChannel, onSelect, onDelete }) {
  try {
    return (
      <div 
        className="bg-white rounded-xl shadow-lg p-6"
        data-name="channel-list"
        data-file="components/ChannelList.js"
      >
        <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
          <div className="icon-list text-xl"></div>
          <span>قائمة القنوات</span>
        </h3>
        
        {channels.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[var(--secondary-color)] flex items-center justify-center">
              <div className="icon-inbox text-2xl text-[var(--primary-color)]"></div>
            </div>
            <p className="text-[var(--text-secondary)]">
              لا توجد قنوات حالياً<br />
              قم بإضافة قناة جديدة
            </p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[600px] overflow-y-auto">
            {channels.map(channel => (
              <div
                key={channel.id}
                className={`channel-card ${currentChannel?.id === channel.id ? 'channel-card-active' : ''}`}
                onClick={() => onSelect(channel)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-[var(--text-primary)]">
                      {channel.name}
                    </h4>
                    {channel.description && (
                      <p className="text-sm text-[var(--text-secondary)] mt-1">
                        {channel.description}
                      </p>
                    )}
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(channel.id);
                    }}
                    className="mr-2 p-2 hover:bg-red-100 rounded-lg transition-colors duration-200"
                  >
                    <div className="icon-trash-2 text-lg text-red-500"></div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error('ChannelList component error:', error);
    return null;
  }
}