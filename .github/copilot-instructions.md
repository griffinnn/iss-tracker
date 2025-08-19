<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Overview
This is an ISS (International Space Station) real-time tracking website that displays the current location of the ISS on an interactive map.

## Technology Stack
- **HTML5** - Semantic structure and layout
- **CSS3** - Modern styling with gradients, animations, and responsive design
- **JavaScript ES6+** - Real-time data fetching and interactive functionality
- **Leaflet.js** - Interactive mapping library
- **Open Notify API** - Real-time ISS position data

## Project Structure
```
/
├── index.html      # Main HTML file with map container and UI
├── styles.css      # CSS styling with space-themed design
├── script.js       # JavaScript for ISS tracking and map functionality
├── README.md       # Project documentation
└── .gitignore      # Git ignore patterns
```

## Key Features
- Real-time ISS position tracking (updates every 5 seconds)
- Interactive world map with satellite and street view options
- Auto-tracking mode to follow the ISS automatically
- Orbital path visualization
- Responsive design for desktop and mobile
- Beautiful space-themed UI with animations

## Development Guidelines
- Use semantic HTML5 elements
- Follow modern CSS practices with flexbox/grid
- Use vanilla JavaScript for maximum compatibility
- Maintain responsive design principles
- Keep code clean and well-commented
- Test across different browsers and devices

## API Information
- **Endpoint**: `http://api.open-notify.org/iss-now.json`
- **Update frequency**: Every 5 seconds
- **Data format**: JSON with latitude/longitude coordinates
- **CORS**: Enabled for client-side requests
