$(document).ready(function(){

    (function() {
        function menuHandler() {
            $(this).toggleClass('fa-times');
            $('.navbar').toggleClass('nav-toggle');
        }
        if (window.PointerEvent) {
            $('#menu').on('pointerdown', menuHandler);
        } else {
            $('#menu').on('click touchend', menuHandler);
        }
    })();
});

// Developer-mode blocking removed to allow browser devtools and right-click