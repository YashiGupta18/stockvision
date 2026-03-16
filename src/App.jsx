import React, { useState, useEffect } from 'react';
import DashboardHome from './components/DashboardHome';
import TechnicalAnalysis from './components/TechnicalAnalysis';
import SentimentAndMacro from './components/SentimentAndMacro';
import PortfolioTracker from './components/PortfolioTracker';
import RecommendationsLog from './components/RecommendationsLog';

const App = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedTicker, setSelectedTicker] = useState('INFY');
  const [allStocks, setAllStocks] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [positions, setPositions] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load all JSON data
  useEffect(() => {
    const loadData = async () => {
      try {
        const [analysisRes, chartsRes, positionsRes, recRes] = await Promise.all([
          fetch('/analysis_results.json'),
          fetch('/charts.json'),
          fetch('/stock_positions.json'),
          fetch('/recommendations.json')
        ]);

        const analysis = await analysisRes.json();
        const charts = await chartsRes.json();
        const pos = await positionsRes.json();
        const rec = await recRes.json();

        setAllStocks(analysis.stocks);
        setChartData(charts.stocks);
        setPositions(pos.positions);
        setRecommendations(rec.recommendations);
        setLoading(false);
      } catch (err) {
        setError('Failed to load data');
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  // Filter data based on selected ticker
  const filteredStocks = allStocks.filter(s => s.ticker === selectedTicker);
  const filteredCharts = chartData.filter(c => c.ticker === selectedTicker);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardHome stockData={filteredStocks} chartData={filteredCharts} />;
      case 'technical':
        return <TechnicalAnalysis stockData={filteredStocks} />;
      case 'sentiment':
        return <SentimentAndMacro stockData={filteredStocks} />;
      case 'portfolio':
        return <PortfolioTracker positions={positions} stockData={allStocks} />;
      case 'recommendations':
        return <RecommendationsLog recommendations={recommendations} />;
      default:
        return <DashboardHome stockData={filteredStocks} chartData={filteredCharts} />;
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="logo">📊 NSE Stock Analysis Dashboard</h1>
          <div className="ticker-selector">
            <label htmlFor="ticker-select">Select Stock:</label>
            <select 
              id="ticker-select"
              value={selectedTicker}
              onChange={(e) => setSelectedTicker(e.target.value)}
            >
              {allStocks.map(stock => (
                <option key={stock.ticker} value={stock.ticker}>
                  {stock.ticker} - {stock.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <div className="sidebar">
        <nav className="sidebar-nav">
          <button
            className={`nav-item ${currentPage === 'dashboard' ? 'active' : ''}`}
            onClick={() => setCurrentPage('dashboard')}
          >
            🏠 Dashboard
          </button>
          <button
            className={`nav-item ${currentPage === 'technical' ? 'active' : ''}`}
            onClick={() => setCurrentPage('technical')}
          >
            📈 Technical Analysis
          </button>
          <button
            className={`nav-item ${currentPage === 'sentiment' ? 'active' : ''}`}
            onClick={() => setCurrentPage('sentiment')}
          >
            💭 Sentiment & Macro
          </button>
          <button
            className={`nav-item ${currentPage === 'portfolio' ? 'active' : ''}`}
            onClick={() => setCurrentPage('portfolio')}
          >
            💼 Portfolio
          </button>
          <button
            className={`nav-item ${currentPage === 'recommendations' ? 'active' : ''}`}
            onClick={() => setCurrentPage('recommendations')}
          >
            📝 Recommendations
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <main className="main-content">
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>NSE Stock Analysis Dashboard © 2026 | Last Updated: {new Date().toLocaleDateString()}</p>
      </footer>
    </div>
  );
};

export default App;
