$(function() {
  $('img[alt*="splash"]', '#splash').css('margin', 'auto');

  // Leave the splash screen after 2 seconds
  setTimeout(function() {
    $.mobile.changePage('#main', 'fade');
  }, 2000);
});
