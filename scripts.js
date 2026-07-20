var map = L.map("map").setView([51.505, -0.09], 13);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution:
    '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(map);

var marker = L.marker([51.5, -0.09]).addTo(map);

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

marker.bindPopup("<b>Hello world!</b><br>I am a popup.").openPopup();

circle.bindPopup("I am a circle.");

polygon.bindPopup("I am a polygon.");

var popup = L.popup();

function onMapClick(e) {
  var popuplat = e.latlng.lat.toFixed(5);
  var popuplng = e.latlng.lng.toFixed(5);

  var text = "You clicked the map at (" + popuplat + ", " + popuplng + ")";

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
