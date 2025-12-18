const name = localStorage.getItem("restaurantName");
const address = localStorage.getItem("restaurantAddress");
const lat = localStorage.getItem("restaurantLat");
const lng = localStorage.getItem("restaurantLng");

document.getElementById("resName").textContent = name;
document.getElementById("resAddress").textContent = address;

document.getElementById("routeBtn").href =
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

document.getElementById("confirmResBtn").addEventListener("click", () => {
  const date = document.getElementById("resDate").value;
  const time = document.getElementById("resTime").value;
  const people = document.getElementById("resPeople").value;

  if (!date || !time || !people) {
    alert("Please fill all reservation details");
    return;
  }

  alert(
    `Reservation preference saved!\n\n` +
    `Restaurant: ${name}\n` +
    `Date: ${date}\n` +
    `Time: ${time}\n` +
    `People: ${people}`
  );
});
