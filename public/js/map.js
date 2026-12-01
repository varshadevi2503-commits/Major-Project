const map = new mapboxgl.Map({
    accessToken: mapToken,
    container: "map",
    center: listing.geometry.coordinates, // [longitude, latitude]
    zoom: 9
});

const marker = new mapboxgl.Marker({ color: "red" })
    .setLngLat(listing.geometry.coordinates)
    .setPopup(new mapboxgl.Popup({offset: 30})
    .setHTML(`<h4>${listing.title}</h4><p>Exact Location will be provided after booking</p>`)
)
    .addTo(map);