var modal = document.getElementById("agendamento-modal");
var btn = document.querySelector(".agendamento-btn a");
var span = document.getElementsByClassName("close-btn")[0];
btn.onclick = function () { modal.style.display = "block" };
span.onclick = function () { modal.style.display = " none " };
window.onclick = function (event) { if (event.target == modal) modal.style.display = "none" };


