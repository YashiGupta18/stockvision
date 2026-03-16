# NSE Stock Analysis Dashboard (Frontend)

A clean, minimal stock analysis dashboard that loads pre-generated JSON data files and visualizes stock analysis results including charts, recommendations, portfolio tracking, sentiment, and technical indicators.

## Features

### 📊 Dashboard Home
- **Ticker selector** to switch between loaded stocks
- **Summary cards** showing current price, recommendation badge, score, P/E ratio, dividend yield
- **Price chart** with Close price, MA20, and MA50 lines using Recharts (last 50 trading days)

### 📈 Technical Analysis Panel
- RSI gauge display with color-coded overbought/oversold zones
- MA20 and MA50 values with trend indicators
- Pie chart breakdown of scoring factors with detailed contribution table

### 💭 Sentiment & Macro View
- Sentiment score display with visual -1 to +1 scale indicator
- Macro indicators: 10Y Treasury Yield and CPI with impact scores
- Combined factor summary bar chart and impact summary table

### 💼 Portfolio Tracker
- Table of current positions with buy price, current price, quantity, and P/L metrics
- Color-coded status (green for profit, red for loss)
- Position alerts (sell recommendations when >15% profit or >10% loss)
- Portfolio summary statistics showing total invested, current value, P&L

### 📝 Recommendations Log
- Historical recommendations table with date, ticker, score, action, and reason
- Filterable by ticker and recommendation type
- Statistics dashboard showing recommendation distribution

## Project Structure

```
stock/
├── index.html              # Entry HTML file
├── vite.config.js         # Vite configuration with React plugin
├── package.json           # Dependencies and scripts
├── public/
│   ├── analysis_results.json    # Stock analysis data
│   ├── charts.json              # Price chart data
│   ├── stock_positions.json     # Portfolio positions
│   └── recommendations.json     # Historical recommendations
└── src/
    ├── main.js            # React entry point
    ├── App.jsx            # Main app component with navigation
    ├── style.css          # Complete dashboard styles
    └── components/
        ├── DashboardHome.jsx        # Home page component
        ├── TechnicalAnalysis.jsx    # Technical analysis page
        ├── SentimentAndMacro.jsx    # Sentiment & macro page
        ├── PortfolioTracker.jsx     # Portfolio tracking page
        └── RecommendationsLog.jsx   # Recommendations page
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`

3. **Build for production:**
   ```bash
   npm build
   ```

## Data Format

### analysis_results.json
Contains stock analysis data for each stock:
```json
{
  "stocks": [
    {
      "ticker": "INFY",
      "name": "Infosys",
      "currentPrice": 1450.50,
      "recommendation": "Buy",
      "score": 78,
      "peRatio": 24.5,
      "dividendYield": 1.2,
      "rsi": 52.3,
      "ma20": 1442.10,
      "ma50": 1420.80,
      "sentiment": 0.65,
      "treasuryYield": 6.8,
      "treasuryImpact": 0.15,
      "cpi": 5.2,
      "cpiImpact": -0.08,
      "scoringFactors": [...]
    }
  ]
}
```

### charts.json
Price chart data with OHLC and moving averages:
```json
{
  "stocks": [
    {
      "ticker": "INFY",
      "chartData": [
        { "date": "2025-12-10", "close": 1380.5, "ma20": 1385.2, "ma50": 1400.1 },
        ...
      ]
    }
  ]
}
```

### stock_positions.json
Current portfolio positions:
```json
{
  "positions": [
    {
      "ticker": "INFY",
      "buyPrice": 1320.50,
      "currentPrice": 1450.50,
      "quantity": 10,
      "buyDate": "2025-09-15",
      "status": "profit"
    }
  ]
}
```

### recommendations.json
Historical recommendations:
```json
{
  "recommendations": [
    {
      "date": "2026-02-10",
      "ticker": "INFY",
      "score": 78,
      "action": "Buy",
      "reason": "Strong momentum with RSI in healthy zone"
    }
  ]
}
```

## Features & Design

### Color Coding
- **Green (#10b981)**: Buy recommendations, profit positions
- **Red (#ef4444)**: Sell recommendations, loss positions
- **Amber (#f59e0b)**: Hold recommendations, neutral sentiment
- **Blue (#3b82f6)**: Primary color for charts and highlights

### Responsive Layout
- Fixed top header with ticker selector
- Sidebar navigation that collapses on mobile
- Grid-based card layout that adapts to screen size
- Scrollable tables with proper overflow handling

### Chart Visualizations
- **Recharts** library for all chart components
- Line charts for price trends with multiple series
- Pie charts for scoring factor breakdown
- Bar charts for macro indicators comparison

## Navigation

Use the sidebar to switch between sections:
1. **Dashboard** - Overview with price chart
2. **Technical Analysis** - RSI, moving averages, scoring factors
3. **Sentiment & Macro** - Sentiment analysis and macro indicators
4. **Portfolio** - Position tracking and alerts
5. **Recommendations** - Historical recommendation log with filtering

## Updating Data

To update the dashboard with real data:
1. Replace the JSON files in `/public/` with your own data
2. Ensure the JSON structure matches the format shown above
3. Refresh the browser to load the new data

## Technologies Used

- **React 18.2** - UI framework
- **Vite 5.0** - Build tool
- **Recharts 2.10** - Chart library
- **CSS3** - Styling with flexbox and grid

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lightweight bundle (~1.5MB with dependencies)
- Lazy loading of components
- Optimized Recharts rendering
- CSS Grid for efficient layouts

## Future Enhancements

- Dark mode toggle
- Export reports as PDF
- Real-time data updates with WebSocket
- Advanced filtering and search
- Custom date range selection
- Multiple portfolio views
- Stock comparison tools

## License

MIT

## Author

Created as a frontend for NSE Stock Analysis Dashboard
