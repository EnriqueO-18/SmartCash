(function($) {
    'use strict';

    $(document).ready(function() {
        
        var $sidebar = $('#sidebar-menu');
        var $hamburger = $('#hamburger-btn');
        var hoverTimeout;

        $hamburger.on('mouseenter', function() {
            clearTimeout(hoverTimeout);
            if (!$sidebar.hasClass('open')) {
                $sidebar.addClass('hover');
            }
        });

        $sidebar.on('mouseenter', function() {
            clearTimeout(hoverTimeout);
            if (!$sidebar.hasClass('open')) {
                $sidebar.addClass('hover');
            }
        });

        $hamburger.on('mouseleave', function() {
            hoverTimeout = setTimeout(function() {
                if (!$sidebar.hasClass('open')) {
                    $sidebar.removeClass('hover');
                }
            }, 200);
        });

        $sidebar.on('mouseleave', function() {
            hoverTimeout = setTimeout(function() {
                if (!$sidebar.hasClass('open')) {
                    $sidebar.removeClass('hover');
                }
            }, 200);
        });

        $hamburger.on('click', function(e) {
            e.stopPropagation();
            $sidebar.toggleClass('open');
            $sidebar.removeClass('hover');
        });

        $(document).on('click', function(e) {
            if (!$(e.target).closest('#sidebar-menu, #hamburger-btn').length) {
                $sidebar.removeClass('open hover');
            }
        });

        $sidebar.on('click', function(e) {
            e.stopPropagation();
        });

        $('.sidebar-nav a').on('click', function() {
            setTimeout(function() {
                $sidebar.removeClass('open hover');
            }, 300);
        });

    });

    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        var target = this.hash;
        var $target = $(target);
        
        if ($target.length) {
            $('html, body').animate({
                scrollTop: $target.offset().top - 70
            }, 900, 'swing');
        }
    });

    $(window).on('scroll', function() {
        if ($(this).scrollTop() > 50) {
            $('#header').addClass('scrolled');
        } else {
            $('#header').removeClass('scrolled');
        }
    });

    var currentSlide = 0;
    var slides = $('.testimonial-item');
    var totalSlides = slides.length;
    var autoSlideInterval;

    function showSlide(index) {
        slides.removeClass('active');
        $('.testimonial-dots .dot').removeClass('active');
        
        $(slides[index]).addClass('active');
        $('.testimonial-dots .dot').eq(index).addClass('active');
        
        currentSlide = index;
    }

    function nextSlide() {
        var next = (currentSlide + 1) % totalSlides;
        showSlide(next);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Click en dots
    $('.testimonial-dots .dot').on('click', function() {
        var index = $(this).data('slide');
        showSlide(index);
        stopAutoSlide();
        startAutoSlide();
    });

    if (slides.length > 0) {
        startAutoSlide();
    }

    $('.testimonial-slider').hover(
        function() {
            stopAutoSlide();
        },
        function() {
            startAutoSlide();
        }
    );

    $('.contact-form').on('submit', function(e) {
        e.preventDefault();
        alert('¡Mensaje enviado! Gracias por contactarnos.');
        this.reset();
    });

    $('.screenshot-item').on('click', function() {
        var imgSrc = $(this).find('img').attr('src');
        
        var lightbox = $('<div class="lightbox-overlay"></div>');
        var img = $('<img src="' + imgSrc + '" class="lightbox-image">');
        var close = $('<span class="lightbox-close">&times;</span>');
        
        lightbox.append(close).append(img);
        $('body').append(lightbox);
        
        setTimeout(function() {
            lightbox.addClass('active');
        }, 10);
        
        close.on('click', function() {
            lightbox.removeClass('active');
            setTimeout(function() {
                lightbox.remove();
            }, 300);
        });
        
        lightbox.on('click', function(e) {
            if (e.target === this) {
                lightbox.removeClass('active');
                setTimeout(function() {
                    lightbox.remove();
                }, 300);
            }
        });
    });

    if (!$('#lightbox-styles').length) {
        $('head').append('<style id="lightbox-styles">' +
            '.lightbox-overlay {' +
            '    position: fixed;' +
            '    top: 0;' +
            '    left: 0;' +
            '    width: 100%;' +
            '    height: 100%;' +
            '    background: rgba(0,0,0,0.9);' +
            '    z-index: 10000;' +
            '    display: flex;' +
            '    align-items: center;' +
            '    justify-content: center;' +
            '    opacity: 0;' +
            '    transition: opacity 0.3s;' +
            '}' +
            '.lightbox-overlay.active {' +
            '    opacity: 1;' +
            '}' +
            '.lightbox-image {' +
            '    max-width: 90%;' +
            '    max-height: 90%;' +
            '    border-radius: 5px;' +
            '}' +
            '.lightbox-close {' +
            '    position: absolute;' +
            '    top: 20px;' +
            '    right: 40px;' +
            '    font-size: 50px;' +
            '    color: #fff;' +
            '    cursor: pointer;' +
            '}' +
            '.lightbox-close:hover {' +
            '    color: #e74c3c;' +
            '}' +
            '</style>');
    }

})(jQuery);



