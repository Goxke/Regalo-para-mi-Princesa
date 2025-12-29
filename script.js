function mostrarMensaje() {
  document.getElementById("sorpresa").innerText =
    "Te amo demasiado mi princesita, quiero que seas la niña más feliz y todo los problemas que tengas podemos arreglarlo entre nosotros. TÚ ERES UNA NIÑA TAN LINDA 🥰❤️";
}


function mostrarVideo() {
  const contenedor = document.getElementById("videoContainer");

  // Limpiar por si se vuelve a presionar
  contenedor.innerHTML = "";

  // Crear el elemento video
  const video = document.createElement("video");
  video.src = "video_novia.mp4";
  video.controls = true;
  video.autoplay = true;
  video.className = "video";

  // Agregar el video al contenedor
  contenedor.appendChild(video);
}





function mostrarVideo() {
  document.getElementById("videoContainer").innerHTML = `
    <video class="video" controls autoplay>
      <source src="video_novia.mp4" type="video/mp4">
    </video>
  `;
}


