document.addEventListener("DOMContentLoaded", function () {
  // Get Elements
  var modal = document.getElementById("messageModal");
  var btn = document.getElementById("openMessage");
  var span = document.getElementsByClassName("close")[0];

  // Open Modal
  btn.onclick = function () {
    modal.style.display = "block";
  };

  // Close Modal
  span.onclick = function () {
    modal.style.display = "none";
  };

  // Close on Click Outside
  window.onclick = function (event) {
    if (event.target == modal) {
      modal.style.display = "none";
    }
  };
});
