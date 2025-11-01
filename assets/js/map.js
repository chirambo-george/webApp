mapboxgl.accessToken = 'pk.eyJ1IjoiY2hpcmFtYm8xNyIsImEiOiJjbWhlc3BxYzMwMzQzMmpzZGpndTdrYWJtIn0.EkyLtUWMMjXKmTIqyNhM9w';

const map = new mapboxgl.Map({
    container: 'map', // container ID
    style: 'mapbox://styles/mapbox/streets-v12',
    center: [35.3188, -15.3860], // starting position [lng, lat]. Note that lat must be set between -90 and 90
    zoom: 11, // starting zoom
});