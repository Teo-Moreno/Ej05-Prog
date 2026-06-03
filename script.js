const error = document.getElementById("error");
function VerificarContra() {
  const password = document.getElementById("contra").value;
  if (password.length < 8) {
    error.innerHTML = "La contraseña es demasiado corta. Minimo 8 caracteres.";
  } else if (password.toLowerCase() == password) {
    error.innerHTML = "La contraseña debe contener minimo una mayuscula.";
  }
}
