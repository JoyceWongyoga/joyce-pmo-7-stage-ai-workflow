// ===== 主应用 =====
function App() {
  const [activeId, setActiveId] = useState('home');
  const isScrollingRef = useRef(false);

  // 滚动监听：高亮当前 section
  useEffect(() => {
    const handleScroll = () => {
      if (isScrollingRef.current) return;

      const sections = STAGES.map(s => document.getElementById(s.id)).filter(Boolean);
      const scrollY = window.scrollY + 200; // 偏移量，提前高亮

      let current = 'home';
      for (const section of sections) {
        if (section.offsetTop <= scrollY) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // 初始调用
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 点击导航：平滑滚动
  const handleNavigate = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    isScrollingRef.current = true;
    setActiveId(id);

    // 考虑顶部偏移
    const top = el.offsetTop - 20;
    window.scrollTo({ top, behavior: 'smooth' });

    // 滚动结束后恢复
    setTimeout(() => {
      isScrollingRef.current = false;
    }, 800);
  };

  return (
    <div className="app-layout">
      <Sidebar activeId={activeId} onNavigate={handleNavigate} />
      <main className="main-content">
        <div className="content-wrapper">
          <HomeSection />
          <InitiationSection />
          <MilestoneSection />
          <ReviewSection />
          <LaunchSection />
          <AssetSection />
          <RetrospectSection />
          <ReuseSection />
        </div>
      </main>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
