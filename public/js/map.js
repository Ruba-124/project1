// map.js
// The global 'listing' variable here is still a string (e.g., '{"geometry":{...}, "title":"..."}').
// It must be parsed first.

// 1. Parse the JSON string into a JavaScript Object
const parsedListing = JSON.parse(listing);

// 2. Access the coordinates from the parsed object
// Add a defensive check to prevent future crashes if geometry is missing
if (parsedListing.geometry && parsedListing.geometry.coordinates) {
    const coordinates = parsedListing.geometry.coordinates;

    // 3. Initialize the map using the coordinates
    mapboxgl.accessToken = mapToken;
    const map = new mapboxgl.Map({
        container: 'map', // ID of the map container HTML element
        style: 'mapbox://styles/mapbox/streets-v12', // Your preferred map style
        center: coordinates, // Use the parsed coordinates
        zoom: 9
    });

    // Add a marker
    new mapboxgl.Marker({ color: 'red' })
        .setLngLat(coordinates)
        .setPopup(
            new mapboxgl.Popup({ offset: 25 })
                .setHTML(`<h4>${parsedListing.title}</h4><p>Exact Location Provided After Booking</p>`)
        )
        .addTo(map);

} else {
    console.error("Map initialization failed: Missing or invalid geometry data.");
}