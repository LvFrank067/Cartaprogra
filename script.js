$(document).ready(function(){
  $('.valentines-day').click(function(){
    // Oculta el sobre y corazón
    $('.envelope, .heart, .text, .front').fadeOut(800, function() {
      // Muestra la carta con una animación suave
      $('#card').addClass('show');

      // Reproduce la música al abrir la carta
      const musica = document.getElementById('musica');
      musica.volume = 0.6;
      musica.play().catch(err => {
        console.log("Autoplay bloqueado por el navegador");
      });
    });
  });
});
