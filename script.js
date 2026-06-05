$(document).ready(function() {
  const $modal = $("#myModal");
  const $modalContent = $(".modal-content");
  const $bgCircle = $(".modal1"); //  добавили

  $("#openModal").click(function() {
    $bgCircle.fadeIn(200); //  показываем круг

    $modal.fadeIn(200, function() {
      $modalContent.css({ transform: "scale(0.5)" });
      setTimeout(() => {
        $modalContent.css({
          transition: "transform 0.6s cubic-bezier(0.68, -0.55, 0.27, 1.55)",
          transform: "scale(1)"
        });
      }, 20);
    });
  });

  $(".close").click(function() {
    $modal.fadeOut(200);
    $bgCircle.fadeOut(200); //  скрываем круг
  });

  $modal.click(function(e) {
    if (e.target === this) {
      $modal.fadeOut(200);
      $bgCircle.fadeOut(200); //  скрываем круг
    }
  });
});