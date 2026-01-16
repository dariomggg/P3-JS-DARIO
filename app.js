const formulario = document.getElementById("formulario");
const mensajes = document.getElementById("mensajes");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    mensajes.textContent = "";
    mensajes.className = "mensajes";

const nombre = document.getElementById("nombre").value.trim();
const apellidos = document.getElementById("apellidos").value.trim();
const email = document.getElementById("email").value;
const password = document.getElementById("password").value;
const password2 = document.getElementById("password2").value;
const edad = document.getElementById("edad").value;
const condiciones = document.getElementById("condiciones").checked;


 let errores = [];

  if (nombre === "" ) {
  }

  if (nombre.length < 3) {
    errores.push("El nombre debe tener como minimo 3 caracteres.");
  }

  if (apellidos === "") {
  }

  if (apellidos.length < 3) {
    errores.push("El apellido debe tener como minimo 3 caracteres.");

  if (password.length < 6) {
    errores.push("La contraseña debe tener como minimo 6 caracteres.");
  }

  if (password !== password2) {
    errores.push("La contraseñas no coinciden, revisalo de nuevo porfavor.");
  }

  const edadNumero = Number(edad);
  if (isNaN(edadNumero) || edadNumero < 0 || edadNumero > 120) {
    errores.push("La edad tiene que ser entre 0 y 120 años.");
  }

 if (!condiciones) {
    errores.push("Debes aceptar las condiciones.");
  }

  if (errores.length > 0) {
     mensajes.classList.remove("ok");
     mensajes.classList.add("err");
     mensajes.innerHTML = errores.join("<br>");
  }
   else {
     mensajes.classList.remove("err");
     mensajes.classList.add("ok");
    mensajes.textContent = "Formulario enviado correctamente";
}

}
});
