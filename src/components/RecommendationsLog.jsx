import React, { useState, useMemo } from 'react';

const RecommendationsLog = ({ recommendations }) => {
  const [filterTicker, setFilterTicker] = useState('');
  const [filterAction, setFilterAction] = useState('');

  const tickers = useMemo(() => {
    const unique = [...new Set(recommendations.map(r => r.ticker))];
    return unique.sort();
  }, [recommendations]);

  const filteredRecommendations = useMemo(() => {
    return recommendations.filter(rec => {
      if (filterTicker && rec.ticker !== filterTicker) return false;
      if (filterAction && rec.action !== filterAction) return false;
      return true;
    });
  }, [recommendations, filterTicker, filterAction]);

  const getActionColor = (action) => {
    if (action === 'Buy') return '#10b981';
    if (action === 'Sell') return '#ef4444';
    return '#f59e0b';
  };

  const getScoreColor = (score) => {
    if (score >= 70) return '#10b981';
    if (score >= 50) return '#f59e0b';
    return '#ef4444';
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="recommendations-log">
      <div className="content-wrapper">
        <h1>Recommendations Log</h1>

        {/* Filters */}
        <div className="filters-section">
          <div className="filter-group">
            <label htmlFor="ticker-filter">Filter by Ticker:</label>
            <select 
              id="ticker-filter"
              value={filterTicker}
              onChange={(e) => setFilterTicker(e.target.value)}
            >
              <option value="">All Tickers</option>
              {tickers.map(ticker => (
                <option key={ticker} value={ticker}>{ticker}</option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="action-filter">Filter by Action:</label>
            <select 
              id="action-filter"
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value)}
            >
              <option value="">All Actions</option>
              <option value="Buy">Buy</option>
              <option value="Hold">Hold</option>
              <option value="Sell">Sell</option>
            </select>
          </div>

          <button 
            className="clear-filters-btn"
            onClick={() => {
              setFilterTicker('');
              setFilterAction('');
            }}
          >
            Clear Filters
          </button>
        </div>

        {/* Recommendations Table */}
        <div className="recommendations-table-container">
          <table className="recommendations-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Ticker</th>
                <th>Score</th>
                <th>Action</th>
                <th>Reason</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecommendations.length > 0 ? (
                filteredRecommendations.map((rec, idx) => (
                  <tr key={idx} className="recommendation-row">
                    <td className="date-cell">{formatDate(rec.date)}</td>
                    <td className="ticker-cell">
                      <strong>{rec.ticker}</strong>
                    </td>
                    <td>
                      <span 
                        className="score-badge"
                        style={{ backgroundColor: getScoreColor(rec.score) }}
                      >
                        {rec.score}/100
                      </span>
                    </td>
                    <td>
                      <span 
                        className="action-badge"
                        style={{ backgroundColor: getActionColor(rec.action) }}
                      >
                        {rec.action}
                      </span>
                    </td>
                    <td className="reason-cell">{rec.reason}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-data">
                    No recommendations found for the selected filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Statistics */}
        <div className="recommendations-stats">
          <div className="card">
            <h3>Statistics</h3>
            <div className="stats-grid">
              <div className="stat">
                <span className="stat-label">Total Recommendations</span>
                <span className="stat-value">{filteredRecommendations.length}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Buy Recommendations</span>
                <span className="stat-value" style={{ color: '#10b981' }}>
                  {filteredRecommendations.filter(r => r.action === 'Buy').length}
                </span>
              </div>
              <div className="stat">
                <span className="stat-label">Hold Recommendations</span>
                <span className="stat-value" style={{ color: '#f59e0b' }}>
                  {filteredRecommendations.filter(r => r.action === 'Hold').length}
                </span>
              </div>
              <div className="stat">
                <span className="stat-label">Sell Recommendations</span>
                <span className="stat-value" style={{ color: '#ef4444' }}>
                  {filteredRecommendations.filter(r => r.action === 'Sell').length}
                </span>
              </div>
              <div className="stat">
                <span className="stat-label">Average Score</span>
                <span className="stat-value">
                  {filteredRecommendations.length > 0
                    ? (filteredRecommendations.reduce((sum, r) => sum + r.score, 0) / filteredRecommendations.length).toFixed(1)
                    : '0'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecommendationsLog;
