import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const DashboardHome = ({ stockData, chartData }) => {
  const stock = stockData[0]; // Default to first stock
  const charts = chartData[0]?.chartData || [];

  const getBadgeColor = (recommendation) => {
    if (recommendation === 'Buy') return '#10b981';
    if (recommendation === 'Sell') return '#ef4444';
    return '#f59e0b';
  };

  return (
    <div className="dashboard-home">
      <div className="content-wrapper">
        {/* Summary Cards */}
        <div className="summary-cards">
          <div className="card">
            <div className="card-label">Current Price</div>
            <div className="card-value">₹{stock.currentPrice.toFixed(2)}</div>
          </div>
          
          <div className="card">
            <div className="card-label">Recommendation</div>
            <div 
              className="recommendation-badge"
              style={{ backgroundColor: getBadgeColor(stock.recommendation) }}
            >
              {stock.recommendation}
            </div>
          </div>

          <div className="card">
            <div className="card-label">Score</div>
            <div className="score-display">{stock.score}/100</div>
          </div>

          <div className="card">
            <div className="card-label">P/E Ratio</div>
            <div className="card-value">{stock.peRatio.toFixed(2)}</div>
          </div>

          <div className="card">
            <div className="card-label">Dividend Yield</div>
            <div className="card-value">{(stock.dividendYield * 100).toFixed(2)}%</div>
          </div>
        </div>

        {/* Price Chart */}
        <div className="chart-container">
          <h2>Price Chart (Last 50 Trading Days)</h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={charts}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                interval={Math.floor(charts.length / 6)}
              />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff',
                  border: '1px solid #ddd',
                  borderRadius: '4px'
                }}
                formatter={(value) => `₹${value.toFixed(2)}`}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="close" 
                stroke="#3b82f6" 
                dot={false}
                strokeWidth={2}
                name="Close Price"
              />
              <Line 
                type="monotone" 
                dataKey="ma20" 
                stroke="#f59e0b" 
                dot={false}
                strokeWidth={1.5}
                strokeDasharray="5 5"
                name="MA20"
              />
              <Line 
                type="monotone" 
                dataKey="ma50" 
                stroke="#10b981" 
                dot={false}
                strokeWidth={1.5}
                strokeDasharray="5 5"
                name="MA50"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
