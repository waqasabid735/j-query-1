$(document).ready(function(){

  // Toggle dark mode
  $("#togglePower").click(function(){
    $("body").toggleClass("dark-mode");
  });

  // Fade fan image
  $("#hideControls").click(function(){
    $("#fan").fadeToggle();
  });

});