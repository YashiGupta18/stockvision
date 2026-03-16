import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const TechnicalAnalysis = ({ stockData }) => {
  const stock = stockData[0];

  const getRSIColor = (rsi) => {
    if (rsi > 70) return '#ef4444'; // Red for overbought
    if (rsi < 30) return '#10b981'; // Green for oversold
    return '#3b82f6'; // Blue for normal
  };

  const getRSIStatus = (rsi) => {
    if (rsi > 70) return 'Overbought';
    if (rsi < 30) return 'Oversold';
    return 'Normal';
  };

  const getMATrend = (price, ma) => {
    return price > ma ? '▲ Above' : '▼ Below';
  };

  const getMATrendColor = (price, ma) => {
    return price > ma ? '#10b981' : '#ef4444';
  };

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="technical-analysis">
      <div className="content-wrapper">
        <h1>Technical Analysis</h1>

        <div className="technical-grid">
          {/* RSI Gauge */}
          <div className="card">
            <h3>RSI Indicator</h3>
            <div className="rsi-container">
              <div className="rsi-display">
                <div 
                  className="rsi-value"
                  style={{ color: getRSIColor(stock.rsi) }}
                >
                  {stock.rsi.toFixed(1)}
                </div>
                <div className="rsi-status" style={{ color: getRSIColor(stock.rsi) }}>
                  {getRSIStatus(stock.rsi)}
                </div>
              </div>
              <div className="rsi-zones">
                <div className="zone overbought">Overbought (&gt;70)</div>
                <div className="zone normal">Normal (30-70)</div>
                <div className="zone oversold">Oversold (&lt;30)</div>
              </div>
            </div>
          </div>

          {/* Moving Averages */}
          <div className="card">
            <h3>Moving Averages</h3>
            <div className="ma-section">
              <div className="ma-item">
                <span className="label">MA20:</span>
                <span className="value">₹{stock.ma20.toFixed(2)}</span>
                <span 
                  className="trend"
                  style={{ color: getMATrendColor(stock.currentPrice, stock.ma20) }}
                >
                  {getMATrend(stock.currentPrice, stock.ma20)}
                </span>
              </div>
              <div className="ma-item">
                <span className="label">MA50:</span>
                <span className="value">₹{stock.ma50.toFixed(2)}</span>
                <span 
                  className="trend"
                  style={{ color: getMATrendColor(stock.currentPrice, stock.ma50) }}
                >
                  {getMATrend(stock.currentPrice, stock.ma50)}
                </span>
              </div>
              <div className="ma-item">
                <span className="label">Current Price:</span>
                <span className="value">₹{stock.currentPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scoring Factors */}
        <div className="card scoring-factors">
          <h3>Score Breakdown ({stock.score}/100)</h3>
          <div className="factors-grid">
            <div className="factors-chart">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={stock.scoringFactors}
                    dataKey="contribution"
                    nameKey="factor"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                  >
                    {stock.scoringFactors.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value} pts`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="factors-list">
              <table className="factors-table">
                <thead>
                  <tr>
                    <th>Factor</th>
                    <th>Contribution</th>
                    <th>%</th>
                  </tr>
                </thead>
                <tbody>
                  {stock.scoringFactors.map((factor, idx) => (
                    <tr key={idx}>
                      <td>{factor.factor}</td>
                      <td>{factor.contribution} pts</td>
                      <td>{((factor.contribution / stock.score) * 100).toFixed(0)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalAnalysis;
