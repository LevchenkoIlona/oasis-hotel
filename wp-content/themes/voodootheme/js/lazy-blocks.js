$(function(){
	
			$('body').on('click', '.podrobnee-title', function(){ 
				event.preventDefault();			
				$(this).slideToggle(500);
				$(this).next(".podrobnee-body").slideToggle(500);
			});
			
			$('body').on('click', '.podrobnee-close', function(){ 
				event.preventDefault();			
				$(this).parent(".podrobnee-body").prev().slideToggle(500);
				$(this).parent(".podrobnee-body").slideToggle(500);
			});
			

			$('body').on('click', '.carrier-title', function(){ 
				event.preventDefault();
				$(this).toggleClass('minus');
				$(this).next(".carrier-body").slideToggle();
			});
/*			
			$('body').on('click', '.carrier-block-btn-title', function(){ 
				event.preventDefault();
				$(this).toggleClass('minus');
				$(this).next(".carrier-block-btn-body").toggleClass('active-carrier');
				$(this).text('Свернуть');
			});
			
			$('body').on('click', '.carrier-block-btn-title.minus', function(){
			$(this).text('Развернуть');	
			});
*/
});