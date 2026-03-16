import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

const SentimentAndMacro = ({ stockData }) => {
  const stock = stockData[0];

  const getSentimentColor = (sentiment) => {
    if (sentiment > 0.3) return '#10b981'; // Green for positive
    if (sentiment < -0.3) return '#ef4444'; // Red for negative
    return '#f59e0b'; // Amber for neutral
  };

  const getSentimentLabel = (sentiment) => {
    if (sentiment > 0.3) return 'Positive';
    if (sentiment < -0.3) return 'Negative';
    return 'Neutral';
  };

  const sentimentGaugeData = [
    { name: 'Negative', value: Math.max(0, -stock.sentiment) },
    { name: 'Positive', value: Math.max(0, stock.sentiment) }
  ];

  const macroIndicators = [
    { name: '10Y Treasury', value: stock.treasuryYield, impact: stock.treasuryImpact },
    { name: 'CPI', value: stock.cpi, impact: stock.cpiImpact }
  ];

  const combinedFactors = [
    { factor: 'Sentiment', score: stock.sentiment },
    { factor: 'Macro Impact', score: (stock.treasuryImpact + stock.cpiImpact) / 2 }
  ];

  return (
    <div className="sentiment-macro">
      <div className="content-wrapper">
        <h1>Sentiment & Macro Indicators</h1>

        <div className="sentiment-macro-grid">
          {/* Sentiment Score */}
          <div className="card">
            <h3>Sentiment Score</h3>
            <div className="sentiment-display">
              <div 
                className="sentiment-value"
                style={{ color: getSentimentColor(stock.sentiment) }}
              >
                {stock.sentiment.toFixed(2)}
              </div>
              <div 
                className="sentiment-label"
                style={{ color: getSentimentColor(stock.sentiment) }}
              >
                {getSentimentLabel(stock.sentiment)}
              </div>
              <div className="sentiment-scale">
                <span className="scale-item">-1</span>
                <span className="scale-item">0</span>
                <span className="scale-item">+1</span>
              </div>
              <div className="sentiment-bar">
                <div 
                  className="sentiment-indicator"
                  style={{ 
                    left: `${((stock.sentiment + 1) / 2) * 100}%`,
                    backgroundColor: getSentimentColor(stock.sentiment)
                  }}
                />
              </div>
            </div>
          </div>

          {/* Macro Indicators */}
          <div className="card">
            <h3>Macro Indicators</h3>
            <div className="macro-list">
              {macroIndicators.map((indicator, idx) => (
                <div key={idx} className="macro-item">
                  <div className="macro-name">{indicator.name}</div>
                  <div className="macro-value">{indicator.value.toFixed(2)}{indicator.name.includes('Treasury') ? '%' : ''}</div>
                  <div 
                    className="macro-impact"
                    style={{ color: indicator.impact > 0 ? '#10b981' : '#ef4444' }}
                  >
                    Impact: {indicator.impact > 0 ? '+' : ''}{indicator.impact.toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Combined Factor Summary */}
        <div className="card factors-summary">
          <h3>Combined Factor Summary</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={combinedFactors}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="factor" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} domain={[-1, 1]} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#fff',
                  border: '1px solid #ddd',
                  borderRadius: '4px'
                }}
                formatter={(value) => value.toFixed(2)}
              />
              <Bar dataKey="score" fill="#3b82f6" radius={[8, 8, 0, 0]}>
                {combinedFactors.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.score > 0 ? '#10b981' : '#ef4444'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Summary Table */}
        <div className="card summary-table">
          <h3>Impact Summary</h3>
          <table className="impact-table">
            <thead>
              <tr>
                <th>Factor</th>
                <th>Value</th>
                <th>Impact Score</th>
                <th>Direction</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sentiment</td>
                <td>{stock.sentiment.toFixed(2)}</td>
                <td>{stock.sentiment.toFixed(2)}</td>
                <td style={{ color: stock.sentiment > 0 ? '#10b981' : '#ef4444' }}>
                  {stock.sentiment > 0 ? '↑ Positive' : '↓ Negative'}
                </td>
              </tr>
              <tr>
                <td>10Y Treasury Yield</td>
                <td>{stock.treasuryYield.toFixed(2)}%</td>
                <td>{stock.treasuryImpact.toFixed(2)}</td>
                <td style={{ color: stock.treasuryImpact > 0 ? '#10b981' : '#ef4444' }}>
                  {stock.treasuryImpact > 0 ? '↑ Positive' : '↓ Negative'}
                </td>
              </tr>
              <tr>
                <td>CPI</td>
                <td>{stock.cpi.toFixed(2)}%</td>
                <td>{stock.cpiImpact.toFixed(2)}</td>
                <td style={{ color: stock.cpiImpact > 0 ? '#10b981' : '#ef4444' }}>
                  {stock.cpiImpact > 0 ? '↑ Positive' : '↓ Negative'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SentimentAndMacro;
