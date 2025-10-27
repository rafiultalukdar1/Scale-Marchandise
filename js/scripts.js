(function($){
	$(document).ready(function() {	

		// Scroll to Top
		jQuery('.scrolltotop').click(function(){
			jQuery('html').animate({'scrollTop' : '0px'}, 400);
			return false;
		});
		
		jQuery(window).scroll(function(){
			var upto = jQuery(window).scrollTop();
			if(upto > 500) {
				jQuery('.scrolltotop').fadeIn();
			} else {
				jQuery('.scrolltotop').fadeOut();
			}
			if(upto > 50) {
				jQuery('.site-header').addClass('nav-fixed');
			}else {
				jQuery('.site-header').removeClass('nav-fixed');
			}
		});

		$(document).ready(function () {
			const offset = 65;
		
			$('.nav-link').on('click', function (e) {
			  const targetId = $(this).attr('href').substring(1);
			  const $target = $('#' + targetId);
		
			  if ($target.length) {
				e.preventDefault();
		
				// Scroll with offset
				$('html, body').animate({
				  scrollTop: $target.offset().top - offset
				}, 500); // 500ms animation
		
				// Dismiss the Bootstrap 5 offcanvas
				const $offcanvas = $('.offcanvas');
				const offcanvasInstance = bootstrap.Offcanvas.getOrCreateInstance($offcanvas[0]);
				offcanvasInstance.hide();
			  }
			});
		  });

		
		// review slider js 

				
		$('.review-slider').owlCarousel({
			loop: true,
			center: true,
			autoplay: true,
			autoplayTimeout: 2000,     
			autoplaySpeed: 1500,  
			autoplayHoverPause: true,   
			margin: 0,
			responsiveClass: true,
			dots: false,
			nav: false,
			responsive: {
			  0: {
				items: 1
			  },
			  768: {
				items: 2
			  },
			  992: {
				items: 3,
				margin: 0,
			  }
			}
		  });
		
		
		  new WOW().init();
		
		
		
		
	});
})(jQuery);