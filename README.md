# 🛰️ ISS Real-Time Tracker

A beautiful, interactive web application that tracks the International Space Station (ISS) in real-time on a world map.

![ISS Tracker](https://img.shields.io/badge/ISS-Real%20Time%20Tracker-blue?style=for-the-badge&logo=satellite)

## ✨ Features

- **Real-time ISS tracking** - Updates every 5 seconds with current ISS position
- **Interactive world map** - Powered by Leaflet.js with satellite and street view options
- **Auto-tracking mode** - Automatically centers the map on the ISS
- **Orbit visualization** - Shows the ISS orbital path over time
- **Live status indicators** - Connection status and data freshness
- **Responsive design** - Works on desktop, tablet, and mobile devices
- **ISS information** - Displays current coordinates, speed, and altitude
- **Beautiful UI** - Modern dark theme with space-inspired design

## 🚀 Quick Start

1. **Clone or download** this repository
2. **Open `index.html`** in any modern web browser
3. **Watch the ISS** move across the world in real-time!

No installation or build process required - just open and go!

## 🌍 How It Works

The application uses:
- **Open Notify API** (`http://api.open-notify.org/iss-now.json`) for real-time ISS position data
- **Leaflet.js** for interactive mapping
- **Vanilla JavaScript** for functionality
- **CSS3** for beautiful styling and animations

### Data Updates
- Position updates every 5 seconds
- Automatic error handling and fallback
- Pauses when browser tab is not visible (saves bandwidth)

### Map Features
- **Satellite view** (default) - High-resolution satellite imagery
- **Street view** - Traditional OpenStreetMap view
- **Custom ISS icon** - Animated satellite marker
- **Orbit trail** - Optional visualization of ISS path
- **Popup information** - Click the ISS for detailed info

## 🎮 Controls

- **Center on ISS** - Instantly center the map on current ISS position
- **Auto-Track: ON/OFF** - Toggle automatic camera following
- **Show Orbit: ON/OFF** - Toggle orbital path visualization

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Mobile browsers

## 🔧 Technical Details

### File Structure
```
/
├── index.html      # Main HTML file
├── styles.css      # CSS styling
├── script.js       # JavaScript functionality
└── README.md       # This file
```

### Key Technologies
- **HTML5** - Semantic structure
- **CSS3** - Modern styling with gradients, animations, and flexbox
- **JavaScript ES6+** - Classes, async/await, fetch API
- **Leaflet.js 1.9.4** - Interactive mapping library

### API Information
- **Endpoint**: `http://api.open-notify.org/iss-now.json`
- **Method**: GET
- **Update frequency**: Every 5 seconds
- **Data format**: JSON with latitude/longitude coordinates

## 🌟 Customization

### Changing Update Frequency
Edit the interval in `script.js`:
```javascript
// Update every 5 seconds (5000ms)
this.updateInterval = setInterval(() => {
    this.updateISS();
}, 5000);
```

### Adding More Map Layers
Add new tile layers in the `initMap()` method:
```javascript
const newLayer = L.tileLayer('your-tile-url-here', {
    attribution: 'Your attribution'
});
```

### Styling the ISS Icon
Modify the `createISSIcon()` method to change appearance:
```javascript
// Custom icon styling in the HTML template
background: radial-gradient(circle, #your-color, #your-color);
```

## 🔍 Troubleshooting

### ISS Not Showing?
- Check your internet connection
- Ensure browser allows cross-origin requests
- Try refreshing the page

### Map Not Loading?
- Check if JavaScript is enabled
- Verify internet connection for tile loading
- Try a different browser

### Outdated Position?
- The API updates every few seconds
- Check the timestamp in the info panel
- Refresh if data seems stale

## 🛰️ About the ISS

The International Space Station (ISS) is a modular space station in low Earth orbit. Key facts:

- **Altitude**: ~408 km (254 miles) above Earth
- **Speed**: ~27,600 km/h (17,150 mph)
- **Orbital period**: ~90 minutes
- **Crew size**: 3-7 astronauts
- **Operational since**: November 2000
- **Visible from Earth**: Yes, with naked eye during certain conditions

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 🙏 Credits

- **ISS Data**: [Open Notify API](http://open-notify.org/)
- **Maps**: [Leaflet.js](https://leafletjs.com/)
- **Satellite Imagery**: [Esri World Imagery](https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9)
- **Street Maps**: [OpenStreetMap](https://www.openstreetmap.org/)

---

Built with ❤️ for space enthusiasts worldwide! 🌍🚀
