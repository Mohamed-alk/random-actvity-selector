const actvities = [
  "play basket ball ",
  "play football",
  "play on your xbox",
  "play on your playstation ",
  "watch tv ",
  "play tennis",
  "swim",
];
function sugestanactvity() {
  const randomIndex = Math.floor(Math.random() * actvities.length);
  document.getElementById("result").innerHTML = actvities[randomIndex];
}
function addactvity() {
  const newactvity = document.getElementById("actvityinput").value.trim();
  if (newactvity != "") actvities.push(newactvity);
  document.getElementById("actvityinput").value = "";
}
