$('.sandwich').click(function(){
	$('.c-hamburger').toggleClass('is-active');
	$('.menu-main-menu-container').toggleClass('show');
});

var shirina = $(window).width();
	if  (shirina > 999) { 

	} else {

	}

$('#toTop').click(function() {
	$('body,html').animate({
		scrollTop: 0
	}, 800);
});

$('.get_call').click(function(){
	$('.pop_call').addClass('show');
});

$('.pop_up_block .fon').click(function(){
	$('.pop_up_block').removeClass('show');
});
$('.pop_up_block .close_form').click(function(){
	$('.pop_up_block').removeClass('show');
});

$('.close').click(function(){
	$('.list_more_text').removeClass('show');
});


$(window).on("scroll", function () {
    var scrolled = $(this).scrollTop();
    if( scrolled > 118 ) {
        $('header').addClass('scrolled');
    }   
    if( scrolled <= 118 ) {     
        $('header').removeClass('scrolled');
    }
});

	
$( document ).ready(function() {

});


$('.main_slider').slick({
	slidesToShow: 1,
		autoplay: true,
		fade: true,
		speed: 2000,
		autoplaySpeed: 6000,
		arrows: false,
		appendArrows: $('.slider_2_arrows'),
        prevArrow: '<svg width="95px" height="178px" style="shape-rendering:geometricPrecision; text-rendering:geometricPrecision; image-rendering:optimizeQuality; fill-rule:evenodd; clip-rule:evenodd" viewBox="0 0 5.42588 10.1622" class="arrow arrow-left slick-arrow"><g id="Layer_x0020_1"><metadata id="CorelCorpID_0Corel-Layer"/><polygon class="fil0" points="5.08048,0 0,5.08048 0.000607737,5.08116 0,5.08176 5.08048,10.1622 5.42588,10.1622 5.42588,9.80699 0.700046,5.08116 5.42588,0.355256 5.42588,0 "/></g></svg>',
        nextArrow: '<svg width="95px" height="178px" style="shape-rendering:geometricPrecision; text-rendering:geometricPrecision; image-rendering:optimizeQuality; fill-rule:evenodd; clip-rule:evenodd" viewBox="0 0 7.84981 14.7021" class="arrow arrow-right slick-arrow"><g id="Layer_x0020_1"><metadata id="CorelCorpID_0Corel-Layer"/><polygon class="fil0" points="0.499699,0 7.84981,7.35011 7.84893,7.35109 7.84981,7.35197 0.499699,14.7021 0,14.7021 0,14.1881 6.83703,7.35109 0,0.513962 0,0 "/></g></svg>'
});

$('.room-slider').slick({
    slidesToShow: 1,
    autoplay: false,
    fade: true,
    speed: 1000,
    arrows: true,
    prevArrow: '<button class="slick-prev" type="button" style="background: rgba(0,0,0,0.5); border: none; width: 27px; height: 52px; border-radius: 0 26px 26px 0; display: flex; align-items: center; justify-content: center; font-size: 0;">' +
                '<span style="color: white; font-size: 30px; line-height: 1; font-weight: 100; transform: scaleX(0.7); display: block;">❮</span>' +
                '</button>',
    nextArrow: '<button class="slick-next" type="button" style="background: rgba(0,0,0,0.5); border: none; width: 27px; height: 52px; border-radius: 26px 0 0 26px; display: flex; align-items: center; justify-content: center; font-size: 0;">' +
                '<span style="color: white; font-size: 30px; line-height: 1; font-weight: 100; transform: scaleX(0.7); display: block;">❯</span>' +
                '</button>'
});


wow = new WOW(
	{
	boxClass:     'wow',
	animateClass: 'animated',
	offset:       0,
	mobile:       true,
	live:         true
	}
)
wow.init();

function setCookie(name, value, days) {
	let expires = "";
	if (days) {
	let date = new Date();
	date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
	expires = "; expires=" + date.toUTCString();
	}
	document.cookie = name + "=" + (value || "") + expires + "; path=/";
}

function getCookie(name) {
	let matches = document.cookie.match(new RegExp("(?:^|; )" + name.replace(/([\.$?*|{}\(\)\[\]\\\/\+^])/g, '\\$1') + "=([^;]*)"));
	return matches ? decodeURIComponent(matches[1]) : undefined;
}

function checkCookies() {
	if (!getCookie('cookies_policy')) {
		$('#cookie_notification').addClass('show');
	}

	$('.cookie_accept').click(function(){
		setCookie('cookies_policy', 'true', 365);
		$('#cookie_notification').removeClass('show');
	});
}

checkCookies();