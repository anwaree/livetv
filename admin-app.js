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

function AdminApp() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [channels, setChannels] = React.useState([]);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const auth = sessionStorage.getItem('adminAuth');
    if (auth === 'true') {
      setIsAuthenticated(true);
      loadChannels();
    }
  }, []);

  const handleLogin = async (username, password) => {
    try {
      const result = await trickleListObjects('admin', 10, true);
      const admin = result.items.find(
        item => item.objectData.Username === username && 
                item.objectData.Password === password
      );
      
      if (admin) {
        sessionStorage.setItem('adminAuth', 'true');
        setIsAuthenticated(true);
        loadChannels();
        return true;
      }
      return false;
    } catch (error) {
      console.error('خطأ في تسجيل الدخول:', error);
      return false;
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('adminAuth');
    setIsAuthenticated(false);
  };

  const loadChannels = async () => {
    try {
      setLoading(true);
      const result = await trickleListObjects('channel', 100, true);
      setChannels(result.items.map(item => ({
        id: item.objectId,
        ...item.objectData
      })));
    } catch (error) {
      console.error('خطأ في تحميل القنوات:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[var(--bg-light)]">
      <AdminHeader onLogout={handleLogout} />
      <ChannelManager 
        channels={channels}
        onRefresh={loadChannels}
        loading={loading}
      />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><AdminApp /></ErrorBoundary>);