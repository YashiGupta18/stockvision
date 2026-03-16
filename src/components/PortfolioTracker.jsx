import React, { useMemo } from 'react';

const PortfolioTracker = ({ positions, stockData }) => {
  const stockMap = useMemo(() => {
    const map = {};
    stockData.forEach(stock => {
      map[stock.ticker] = stock;
    });
    return map;
  }, [stockData]);

  const getStatusColor = (status) => {
    return status === 'profit' ? '#10b981' : '#ef4444';
  };

  const calculateMetrics = (position) => {
    const pnlPercent = ((position.currentPrice - position.buyPrice) / position.buyPrice) * 100;
    const pnlValue = (position.currentPrice - position.buyPrice) * position.quantity;
    
    const buyDate = new Date(position.buyDate);
    const today = new Date();
    const holdDays = Math.floor((today - buyDate) / (1000 * 60 * 60 * 24));
    
    return { pnlPercent, pnlValue, holdDays };
  };

  const shouldAlert = (position, metrics) => {
    const alerts = [];
    if (metrics.pnlPercent > 15) {
      alerts.push('Sell - High Profit (>15%)');
    }
    if (metrics.pnlPercent < -10) {
      alerts.push('Sell - High Loss (>10%)');
    }
    return alerts;
  };

  return (
    <div className="portfolio-tracker">
      <div className="content-wrapper">
        <h1>Portfolio Tracker</h1>

        <div className="portfolio-table-container">
          <table className="portfolio-table">
            <thead>
              <tr>
                <th>Ticker</th>
                <th>Buy Price</th>
                <th>Current Price</th>
                <th>Quantity</th>
                <th>P&L %</th>
                <th>P&L Value</th>
                <th>Hold Duration</th>
                <th>Status</th>
                <th>Alerts</th>
              </tr>
            </thead>
            <tbody>
              {positions.map((position, idx) => {
                const metrics = calculateMetrics(position);
                const alerts = shouldAlert(position, metrics);
                const totalValue = position.currentPrice * position.quantity;
                const totalBuyValue = position.buyPrice * position.quantity;

                return (
                  <tr key={idx} className="position-row">
                    <td className="ticker-cell">
                      <strong>{position.ticker}</strong>
                    </td>
                    <td>₹{position.buyPrice.toFixed(2)}</td>
                    <td>₹{position.currentPrice.toFixed(2)}</td>
                    <td>{position.quantity}</td>
                    <td 
                      style={{ 
                        color: getStatusColor(position.status),
                        fontWeight: 'bold'
                      }}
                    >
                      {metrics.pnlPercent > 0 ? '+' : ''}{metrics.pnlPercent.toFixed(2)}%
                    </td>
                    <td 
                      style={{ 
                        color: getStatusColor(position.status),
                        fontWeight: 'bold'
                      }}
                    >
                      {metrics.pnlValue > 0 ? '+' : ''}₹{metrics.pnlValue.toFixed(2)}
                    </td>
                    <td>{metrics.holdDays} days</td>
                    <td>
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(position.status) }}
                      >
                        {position.status === 'profit' ? '↑ Profit' : '↓ Loss'}
                      </span>
                    </td>
                    <td>
                      {alerts.length > 0 ? (
                        <div className="alerts-cell">
                          {alerts.map((alert, i) => (
                            <div key={i} className="alert-badge">
                              {alert}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="no-alert">None</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Portfolio Summary */}
        <div className="portfolio-summary">
          <div className="card">
            <h3>Portfolio Summary</h3>
            <div className="summary-stats">
              {(() => {
                let totalValue = 0;
                let totalInvested = 0;
                let profitCount = 0;
                let lossCount = 0;

                positions.forEach(pos => {
                  totalValue += pos.currentPrice * pos.quantity;
                  totalInvested += pos.buyPrice * pos.quantity;
                  if (pos.status === 'profit') profitCount++;
                  else lossCount++;
                });

                const totalPnL = totalValue - totalInvested;
                const totalPnLPercent = (totalPnL / totalInvested) * 100;

                return (
                  <>
                    <div className="stat-item">
                      <span className="label">Total Invested:</span>
                      <span className="value">₹{totalInvested.toFixed(2)}</span>
                    </div>
                    <div className="stat-item">
                      <span className="label">Current Value:</span>
                      <span className="value">₹{totalValue.toFixed(2)}</span>
                    </div>
                    <div className="stat-item">
                      <span 
                        className="label"
                        style={{ color: totalPnL > 0 ? '#10b981' : '#ef4444' }}
                      >
                        Total P&L:
                      </span>
                      <span 
                        className="value"
                        style={{ color: totalPnL > 0 ? '#10b981' : '#ef4444' }}
                      >
                        {totalPnL > 0 ? '+' : ''}₹{totalPnL.toFixed(2)} ({totalPnLPercent > 0 ? '+' : ''}{totalPnLPercent.toFixed(2)}%)
                      </span>
                    </div>
                    <div className="stat-item">
                      <span className="label">Winning Positions:</span>
                      <span className="value" style={{ color: '#10b981' }}>{profitCount}</span>
                    </div>
                    <div className="stat-item">
                      <span className="label">Losing Positions:</span>
                      <span className="value" style={{ color: '#ef4444' }}>{lossCount}</span>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioTracker;
