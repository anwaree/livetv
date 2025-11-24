class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">حدث خطأ</h1>
            <button onClick={() => window.location.reload()} className="btn-primary">
              إعادة التحميل
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [channels, setChannels] = React.useState([]);
  const [currentChannel, setCurrentChannel] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [selectedCategory, setSelectedCategory] = React.useState('الكل');

  React.useEffect(() => {
    loadChannels();
  }, []);

  const loadChannels = async () => {
    try {
      setLoading(true);
      const result = await trickleListObjects('channel', 100, true);
      const activeChannels = result.items
        .filter(item => item.objectData.IsActive)
        .map(item => ({
          id: item.objectId,
          ...item.objectData
        }));
      setChannels(activeChannels);
    } catch (error) {
      console.error('خطأ في تحميل القنوات:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['الكل', ...new Set(channels.map(ch => ch.Category))];
  const filteredChannels = selectedCategory === 'الكل' 
    ? channels 
    : channels.filter(ch => ch.Category === selectedCategory);

  return (
    <div className="min-h-screen bg-[var(--bg-light)]">
      <ViewerHeader />
      
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <VideoPlayer channel={currentChannel} />
          </div>
          
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-4 mb-4">
              <div className="flex gap-2 flex-wrap">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                      selectedCategory === cat
                        ? 'bg-[var(--primary-color)] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            
            <ChannelGrid 
              channels={filteredChannels}
              currentChannel={currentChannel}
              onSelect={setCurrentChannel}
              loading={loading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><App /></ErrorBoundary>);