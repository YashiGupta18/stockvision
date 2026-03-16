# Quick Start Guide

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

The application will open at `http://localhost:5173`

### 3. View the Dashboard
- **Dashboard Tab**: See the overview with price chart
- **Technical Analysis**: View RSI, moving averages, and scoring factors
- **Sentiment & Macro**: Check sentiment scores and macro indicators
- **Portfolio**: Monitor your positions and P/L
- **Recommendations**: Browse historical recommendations

## Ticker Selector
Use the dropdown in the header to switch between INFY, TCS, and WIPRO

## Features Overview

### Quick Wins to Try
1. Switch between different stocks using the ticker selector
2. View the price chart with multiple moving averages
3. Check the portfolio tracker for position alerts
4. Filter recommendations by ticker and action type
5. Analyze technical indicators and RSI levels

## Sample Data
All sample data is pre-loaded in the `/public` folder:
- `analysis_results.json` - Stock metrics and scores
- `charts.json` - Price history (last 50 trading days)
- `stock_positions.json` - Portfolio holdings
- `recommendations.json` - Historical recommendations

## File Structure
```
src/
├── App.jsx                    # Main application
├── main.js                   # React entry point
├── style.css                 # All styling
└── components/               # React components
    ├── DashboardHome.jsx
    ├── TechnicalAnalysis.jsx
    ├── SentimentAndMacro.jsx
    ├── PortfolioTracker.jsx
    └── RecommendationsLog.jsx
```

## Building for Production
```bash
npm run build
```

Output will be in the `dist` folder, ready to deploy.

## Customization

### Change Stock Data
Edit JSON files in `/public/`:
- Modify `analysis_results.json` for stock metrics
- Update `charts.json` for price data
- Change `stock_positions.json` for portfolio

### Modify Colors
Edit CSS variables in `src/style.css`:
```css
:root {
  --primary: #3b82f6;      /* Main blue */
  --success: #10b981;      /* Green */
  --danger: #ef4444;       /* Red */
  --warning: #f59e0b;      /* Amber */
}
```

### Add New Stocks
Add entries to all JSON files with the same structure.

## Troubleshooting

### Port Already in Use
If port 5173 is busy:
```bash
npm run dev -- --port 3000
```

### Data Not Loading
- Check browser console for errors
- Verify JSON files are in `/public` folder
- Ensure JSON structure matches the format

### Styles Not Applied
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server
- Check `src/style.css` syntax

## Next Steps

1. **Replace with Real Data**: Update JSON files with actual NSE stock data
2. **Add Backend Integration**: Connect to Python backend for live data
3. **Deploy**: Build and deploy to hosting (Vercel, Netlify, etc.)
4. **Enhance**: Add more stocks, features, or real-time updates

## Support

For issues or questions, refer to the main README.md file.
