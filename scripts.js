var osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
});

var osmHOT = L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap contributors, Tiles style by Humanitarian OpenStreetMap Team hosted by OpenStreetMap France'});

var map = L.map('map', {
    center: [39.73, -104.99],
    zoom: 10,
    layers: [osm, osmHOT]
});

var baseMaps = {
    "OpenStreetMap": osm,
    "OpenStreetMap.HOT": osmHOT
};

var overlayMaps = {};

var layerControl = L.control.layers(baseMaps, overlayMaps).addTo(map);


map.locate({ setView: true, maxZoom: 16 });

function onLocationFound(e) {
  var radius = e.accuracy;

  L.marker(e.latlng).addTo(map)
    .bindPopup("You are within " + radius + " meters from this point").openPopup();

  L.circle(e.latlng, radius).addTo(map);
}

map.on("locationfound", onLocationFound);

var greenIcon = L.icon({
    iconUrl: 'images/leaf-green.png',
    shadowUrl: 'images/leaf-shadow.png',

    iconSize:     [38, 95], 
    shadowSize:   [50, 64], 
    iconAnchor:   [22, 94], 
    shadowAnchor: [4, 62],  
    popupAnchor:  [-3, -76] 
});

var redIcon = L.icon({
    iconUrl: 'images/leaf-red.png',
    shadowUrl: 'images/leaf-shadow.png',

    iconSize:     [38, 95],
    shadowSize:   [50, 64], 
    iconAnchor:   [22, 94], 
    shadowAnchor: [4, 62],  
    popupAnchor:  [-3, -76] 
});

var orangeIcon = L.icon({
    iconUrl: 'images/leaf-orange.png',
    shadowUrl: 'images/leaf-shadow.png',

    iconSize:     [38, 95], 
    shadowSize:   [50, 64],
    iconAnchor:   [22, 94], 
    shadowAnchor: [4, 62],  
    popupAnchor:  [-3, -76] 
});

L.marker([74.5, -40.09], { icon: greenIcon }).addTo(map);
L.marker([29.51, 79.1], { icon: redIcon }).addTo(map);
L.marker([51.52, -0.11], { icon: orangeIcon }).addTo(map);

function onLocationError(e) {
  alert(e.message);
}

map.on("locationerror", onLocationError);

var circle = L.circle([51.508, -0.11], {
  color: "red",
  fillColor: "#f03",
  fillOpacity: 0.5,
  radius: 500,
}).addTo(map);

var polygon = L.polygon([
  [51.509, -0.08],
  [51.503, -0.06],
  [51.51, -0.047],
]).addTo(map);

fetch("geoData.geojson")
  .then((res) => res.json())
  .then((data) => {
    var baseballStadium = L.geoJSON(data.features[0]).addTo(map);
    var bermudaTriangle = L.geoJSON(data.features[1]).addTo(map);
    var greatBritain = L.geoJSON(data.features[2]).addTo(map);
    var continents = L.geoJSON(data.features[3]).addTo(map);
  })
  .catch((error) => {
    console.error("Error loading GeoJSON:", error);
  });

circle.bindPopup("I am a circle.");

polygon.bindPopup("I am a polygon.");

var popup = L.popup();

function onMapClick(e) {
  var popuplat = e.latlng.lat.toFixed(3);
  var popuplng = e.latlng.lng.toFixed(3);

  var copyText = popuplat + ", " + popuplng;
  navigator.clipboard.writeText(copyText)
  var text = "Coppied (" + popuplat + ", " + popuplng + ") to clipboard";

  popup.setLatLng(e.latlng).setContent(text).openOn(map);
}

map.on("click", onMapClick);

function goToLocation(lat, lng) {
  map.flyTo([lat, lng], 12);
}

document
  .getElementById("locationForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    var lat = parseFloat(document.getElementById("latitude").value);
    var lng = parseFloat(document.getElementById("longitude").value);
    goToLocation(lat, lng);
  });

var cursorPosition = { x: 0, y: 0 };

map.on("mousemove", function (e) {
    var latlng = e.latlng;
    cursorPosition.x = latlng.lat.toFixed(5);
    cursorPosition.y = latlng.lng.toFixed(5);
    var cursorText = "Current Cursor Co-ordinates: (" + cursorPosition.x + ", " + cursorPosition.y + ")";
    document.getElementById("currentPosition").textContent = cursorText;
});


