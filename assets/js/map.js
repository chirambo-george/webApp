mapboxgl.accessToken = 'pk.eyJ1IjoiY2hpcmFtYm8xNyIsImEiOiJjbWhlc3BxYzMwMzQzMmpzZGpndTdrYWJtIn0.EkyLtUWMMjXKmTIqyNhM9w';

const map = new mapboxgl.Map({
    container: 'map', // container ID
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [35.3188, -15.3860], // starting position [lng, lat]. Note that lat must be set between -90 and 90
    zoom: 11, // starting zoom
});


// Create constants to use in getIso()
const urlBase = 'https://api.mapbox.com/isochrone/v1/mapbox/';
const lon = -77.034;
const lat = 38.899;
const profile = 'cycling'; // Set the default routing profile
const minutes = 10; // Set the default duration

// Create a function that sets up the Isochrone API query then makes an fetch call
async function getIso() {
    const query = await fetch(
    'https://api.mapbox.com/isochrone/v1/mapbox/walking/35.3188, -15.3860.json?contours_minutes=15&polygons=true&access_token=pk.eyJ1IjoiY2hpcmFtYm8xNyIsImEiOiJjbWhlc3BxYzMwMzQzMmpzZGpndTdrYWJtIn0.EkyLtUWMMjXKmTIqyNhM9w',
    // `${urlBase}${profile}/${lon},${lat}?contours_minutes=${minutes}&polygons=true&access_token=${mapboxgl.accessToken}`,
    { method: 'GET' }
    );
    const data = await query.json();
    // Set the 'iso' source's data to what's returned by the API query
    map.getSource('iso').setData(data);
}

// Call the getIso function
// You will remove this later - it's just here so you can see the console.log results in this step
map.on('load', () => {
  // When the map loads, add the source and layer
    map.addSource('iso', {
        type: 'geojson',
        data: {
        type: 'FeatureCollection',
        features: []
        }
    });

    map.addLayer(
        {
        id: 'isoLayer',
        type: 'fill',
        // Use "iso" as the data source for this layer
        source: 'iso',
        layout: {},
        paint: {
            // The fill color for the layer is set to a light purple
            'fill-color': '#5a3fc0',
            'fill-opacity': 0.3
        }
        },
        'poi-label'
    );

    // Make the API call
    getIso();
});


// Target the "params" form in the HTML portion of your code
const params = document.getElementById('params');

