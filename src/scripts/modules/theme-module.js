AppName.Modules.ThemeModule = (function () {
  //Dependencies
  var core = AppName.Core;

  //////////////////////
  // Private Methods //
  ////////////////////
  const _privateMethod = () => {
    // private stuff
  };

  
const _navToggler = () => {
    $('.custom-toggler').on('click', function () {
      $('.navbar-collapse').toggleClass('open');
      $(this).toggleClass('open');
    });

    $('.footer-menu .dropdown').on('click', function () {
      const $menu = $(this).closest('.footer-menu').find('ul');
      $menu.toggleClass('show');
    });
};

var _stickynav = function () {
  $(window).on("load scroll", function () {
    if ($(this).scrollTop() > 0) {
      $('header').addClass('sticky');
    } else {
      $('header').removeClass('sticky');
    }
  });
};

  /////////////////////
  // Public Methods //
  ///////////////////
  const init = function () {
    _privateMethod();
    _navToggler();
    _stickynav();
  };

  return {
    init: init,
  };
})();
