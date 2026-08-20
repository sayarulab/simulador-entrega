function mostrarPantalla(numero) {

  document
    .getElementById("pantalla1")
    .classList.add("oculto");

  document
    .getElementById("pantalla2")
    .classList.add("oculto");

  document
    .getElementById("pantalla3")
    .classList.add("oculto");


  document
    .getElementById("pantalla" + numero)
    .classList.remove("oculto");
}


function guardarEntrega() {

  const archivo =
    document.getElementById("archivo");


  if (archivo.files.length === 0) {

    alert(
      "Primero debe seleccionar un archivo."
    );

    return;
  }


  const nombre =
    archivo.files[0].name;


  document
    .getElementById("estadoEntrega")
    .innerHTML =
      "<strong>Archivo cargado correctamente:</strong> "
      + nombre;


  alert(
    "¡Práctica completada!\n\n" +
    "El archivo fue seleccionado correctamente.\n" +
    "Esta es una simulación y el archivo no fue enviado."
  );


  mostrarPantalla(2);
}
