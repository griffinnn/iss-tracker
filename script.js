// ISS Real-Time Tracker JavaScript

class ISSTracker {
    constructor() {
        this.map = null;
        this.issMarker = null;
        this.orbitPath = [];
        this.orbitPolyline = null;
        this.isTracking = false;
        this.showOrbit = false;
        this.updateInterval = null;
        this.issIcon = null;
        
        this.init();
    }

    init() {
        this.initMap();
        this.createISSIcon();
        this.setupEventListeners();
        this.startTracking();
    }

    initMap() {
        // Initialize the map
        this.map = L.map('map').setView([0, 0], 2);

        // Add satellite imagery tile layer
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: 'Tiles &copy; Esri',
            maxZoom: 18
        }).addTo(this.map);

        // Add a second layer option - OpenStreetMap
        const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        });

        // Layer control
        const baseMaps = {
            "Satellite": L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
                attribution: 'Tiles &copy; Esri'
            }),
            "OpenStreetMap": osmLayer
        };

        L.control.layers(baseMaps).addTo(this.map);
    }

    createISSIcon() {
        // Create a custom ISS icon
        this.issIcon = L.divIcon({
            className: 'iss-icon',
            html: `
                <div style="
                    width: 40px;
                    height: 40px;
                    background: radial-gradient(circle, #ffff00, #ff6600);
                    border-radius: 50%;
                    border: 3px solid #ffffff;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 20px;
                    box-shadow: 0 0 20px rgba(255, 255, 0, 0.8);
                    animation: rotate 10s linear infinite;
                ">🛰️</div>
                <style>
                    @keyframes rotate {
                        from { transform: rotate(0deg); }
                        to { transform: rotate(360deg); }
                    }
                </style>
            `,
            iconSize: [40, 40],
            iconAnchor: [20, 20]
        });
    }

    setupEventListeners() {
        // Center on ISS button
        document.getElementById('center-iss').addEventListener('click', () => {
            if (this.issMarker) {
                this.map.setView(this.issMarker.getLatLng(), 4);
            }
        });

        // Toggle auto-tracking button
        document.getElementById('toggle-tracking').addEventListener('click', () => {
            this.isTracking = !this.isTracking;
            const btn = document.getElementById('toggle-tracking');
            btn.textContent = `Auto-Track: ${this.isTracking ? 'ON' : 'OFF'}`;
            btn.classList.toggle('active', this.isTracking);
        });

        // Toggle orbit display button
        document.getElementById('toggle-orbit').addEventListener('click', () => {
            this.showOrbit = !this.showOrbit;
            const btn = document.getElementById('toggle-orbit');
            btn.textContent = `Show Orbit: ${this.showOrbit ? 'ON' : 'OFF'}`;
            btn.classList.toggle('active', this.showOrbit);
            
            if (!this.showOrbit && this.orbitPolyline) {
                this.map.removeLayer(this.orbitPolyline);
                this.orbitPath = [];
            }
        });
    }

    async fetchISSLocation() {
        try {
            const response = await fetch('http://api.open-notify.org/iss-now.json');
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            return {
                latitude: parseFloat(data.iss_position.latitude),
                longitude: parseFloat(data.iss_position.longitude),
                timestamp: data.timestamp
            };
        } catch (error) {
            console.error('Error fetching ISS location:', error);
            this.updateStatus('Error: Unable to fetch ISS data', false);
            
            // Return a fallback position (over the Pacific Ocean)
            return {
                latitude: 0,
                longitude: 0,
                timestamp: Math.floor(Date.now() / 1000),
                error: true
            };
        }
    }

    updateISSPosition(position) {
        const { latitude, longitude, timestamp, error } = position;
        
        // Update coordinates display
        document.getElementById('coordinates').textContent = 
            `Lat: ${latitude.toFixed(4)}°, Lon: ${longitude.toFixed(4)}°`;
        
        // Update timestamp
        const date = new Date(timestamp * 1000);
        document.getElementById('timestamp').textContent = 
            `Last Update: ${date.toLocaleTimeString()}`;

        // Update status
        if (error) {
            this.updateStatus('Connection Error', false);
        } else {
            this.updateStatus('Live Tracking', true);
        }

        // Update or create ISS marker
        const latLng = [latitude, longitude];
        
        if (this.issMarker) {
            this.issMarker.setLatLng(latLng);
        } else {
            this.issMarker = L.marker(latLng, { icon: this.issIcon }).addTo(this.map);
            this.issMarker.bindPopup(`
                <div style="text-align: center;">
                    <h3>🛰️ International Space Station</h3>
                    <p><strong>Current Position:</strong><br>
                    ${latitude.toFixed(4)}°N, ${longitude.toFixed(4)}°E</p>
                    <p><strong>Altitude:</strong> ~408 km</p>
                    <p><strong>Speed:</strong> ~27,600 km/h</p>
                    <p><strong>Crew:</strong> 3-7 astronauts</p>
                </div>
            `);
        }

        // Add to orbit path
        if (this.showOrbit && !error) {
            this.orbitPath.push(latLng);
            
            // Keep only last 100 positions to avoid memory issues
            if (this.orbitPath.length > 100) {
                this.orbitPath.shift();
            }
            
            // Remove old orbit line and add new one
            if (this.orbitPolyline) {
                this.map.removeLayer(this.orbitPolyline);
            }
            
            this.orbitPolyline = L.polyline(this.orbitPath, {
                color: '#00ff00',
                weight: 3,
                opacity: 0.7
            }).addTo(this.map);
        }

        // Auto-track ISS
        if (this.isTracking && !error) {
            this.map.setView(latLng, this.map.getZoom());
        }
    }

    updateStatus(message, isConnected) {
        const statusText = document.getElementById('status-text');
        const statusIndicator = document.getElementById('status-indicator');
        
        statusText.textContent = message;
        statusIndicator.classList.toggle('connected', isConnected);
    }

    async updateISS() {
        try {
            const position = await this.fetchISSLocation();
            this.updateISSPosition(position);
        } catch (error) {
            console.error('Error updating ISS position:', error);
            this.updateStatus('Update Failed', false);
        }
    }

    startTracking() {
        // Initial update
        this.updateISS();
        
        // Update every 5 seconds
        this.updateInterval = setInterval(() => {
            this.updateISS();
        }, 5000);
        
        console.log('ISS tracking started - updating every 5 seconds');
    }

    stopTracking() {
        if (this.updateInterval) {
            clearInterval(this.updateInterval);
            this.updateInterval = null;
        }
    }
}

// Additional utility functions
function getISSFacts() {
    const facts = [
        "The ISS orbits Earth every 90 minutes",
        "The ISS travels at approximately 27,600 km/h (17,150 mph)",
        "The ISS is about the size of a football field",
        "The ISS has been continuously occupied since November 2000",
        "The ISS orbits at an altitude of approximately 408 km (254 miles)",
        "The ISS can be seen from Earth with the naked eye",
        "The ISS weighs approximately 420,000 kg (925,000 pounds)",
        "The ISS completes about 15.5 orbits around Earth every day",
        "Astronauts on the ISS experience 16 sunrises and sunsets each day",
        "The ISS is the largest human-made object ever to fly in space",
        "The ISS cost approximately $150 billion to build and operate",
        "The ISS has solar panels that could power about 40 average homes",
        "Astronauts float in zero gravity because they're in constant free fall",
        "The ISS has the volume of a large house with 6 bedrooms",
        "Water on the ISS forms perfect spheres due to surface tension",
        "The ISS travels the distance from Earth to the Moon in about a day",
        "Astronauts must exercise 2.5 hours daily to prevent bone and muscle loss",
        "The ISS has been visited by astronauts from 19 different countries",
        "Fire burns in a sphere shape in the microgravity environment of the ISS",
        "The ISS is powered entirely by solar energy from its large panels",
        "Astronauts on the ISS grow about 2 inches taller due to spine elongation",
        "The ISS has its own water recycling system that purifies urine and sweat",
        "Temperature on the ISS can range from -157°C to +121°C outside",
        "The ISS orbits at about 17,500 mph - that's 5 miles per second!",
        "Astronauts eat rehydrated and thermostabilized food on the ISS",
        "The ISS has been home to over 270 people from around the world",
        "Plants can grow on the ISS, and astronauts have grown lettuce and radishes",
        "The ISS generates its own oxygen through electrolysis of water",
        "Sleeping on the ISS requires being strapped into a sleeping bag on the wall",
        "The ISS has conducted over 3,000 scientific experiments",
        "Tears don't fall on the ISS - they form bubbles around your eyes",
        "The ISS is about 109 meters long and 73 meters wide",
        "Astronauts use special pens that work in zero gravity (not just pencils!)",
        "The ISS has its own internet connection and WiFi network",
        "Spacewalks outside the ISS can last up to 8 hours",
        "The ISS orbits Earth at an inclination of 51.6 degrees",
        "Astronauts can vote in elections from space using secure email",
        "The ISS has a robotic arm called Canadarm2 that's 17.6 meters long",
        "Coffee tastes different on the ISS due to the lack of gravity",
        "The ISS has special toilets that use airflow instead of gravity",
        "Astronauts can see lightning storms from above on the ISS",
        "The ISS experiences extreme temperature swings as it orbits",
        "Mice and other small animals have been research subjects on the ISS",
        "The ISS has a special module called Columbus for European experiments",
        "Astronauts must learn Russian language to operate on the ISS",
        "The ISS docks with visiting spacecraft multiple times per year",
        "Blood behaves differently in space, forming perfect spheres when drawn",
        "The ISS has redundant life support systems for safety",
        "Astronauts exercise on a treadmill, bike, and weightlifting device on the ISS",
        "The ISS can be photographed from Earth with a good telescope"
    ];
    
    return facts[Math.floor(Math.random() * facts.length)];
}

// Initialize the ISS tracker when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const tracker = new ISSTracker();
    
    // Add a fun fact to the console
    console.log('🛰️ ISS Fun Fact:', getISSFacts());
    
    // Handle page visibility changes to pause/resume tracking
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            tracker.stopTracking();
            console.log('Tracking paused - page not visible');
        } else {
            tracker.startTracking();
            console.log('Tracking resumed - page visible');
        }
    });
});

// Export for potential module use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ISSTracker;
}
