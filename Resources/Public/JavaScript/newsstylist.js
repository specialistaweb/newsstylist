/*!
 * EXT:newsstylist - Swiper 14 initialisation from data attributes (no inline scripts, CSP friendly).
 * Every container is initialised on its own: arrows and bullets are scoped to it.
 */
(function () {
    'use strict';

    function int(el, name, fallback) {
        var v = parseInt(el.getAttribute('data-ns-' + name), 10);
        return isNaN(v) ? fallback : v;
    }

    function options(el) {
        var items = Math.min(Math.max(int(el, 'items', 3), 1), 6);
        var scroll = el.getAttribute('data-ns-swiper') || 'responsive';
        var prev = el.querySelector(':scope > .swiper-button-prev, :scope > .swiper-controls > .swiper-button-prev');
        var next = el.querySelector(':scope > .swiper-button-next, :scope > .swiper-controls > .swiper-button-next');
        var bullets = el.querySelector(':scope > .swiper-pagination, :scope > .swiper-controls > .swiper-pagination');
        var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var o = {
            loop: true,
            speed: reduced ? 0 : int(el, 'speed', 1200),
            mousewheel: int(el, 'mousewheel', 1) === 1,
            keyboard: int(el, 'keyboard', 1) === 1 ? { enabled: true, onlyInViewport: true } : false,
            watchOverflow: true
        };
        if (int(el, 'autoplay', 1) === 1 && !reduced) {
            o.autoplay = { delay: int(el, 'delay', 2000), disableOnInteraction: false };
        }
        if (prev && next) {
            o.navigation = { prevEl: prev, nextEl: next };
            // keep the translated labels of the buttons (a11y would replace them with English texts)
            o.a11y = {
                prevSlideMessage: prev.getAttribute('aria-label') || 'Previous slide',
                nextSlideMessage: next.getAttribute('aria-label') || 'Next slide'
            };
        }
        if (bullets) {
            o.pagination = { el: bullets, clickable: true };
        }
        switch (scroll) {
            case 'oneSlideFade':
                o.effect = 'fade';
                o.fadeEffect = { crossFade: true };
                o.slidesPerView = 1;
                break;
            case 'flip':
                o.effect = 'flip';
                o.grabCursor = true;
                o.slidesPerView = 1;
                break;
            case 'coverflow':
                o.effect = 'coverflow';
                o.grabCursor = true;
                o.centeredSlides = true;
                o.slidesPerView = 1;
                o.coverflowEffect = { rotate: -20, stretch: 0, depth: 100, modifier: 1, slideShadows: true };
                o.breakpoints = {
                    480: { slidesPerView: 1 },
                    640: { slidesPerView: Math.min(items, 3) },
                    768: { slidesPerView: Math.min(items, 6) },
                    1024: { slidesPerView: items }
                };
                break;
            case 'watchSlidesVisibility':
                o.slidesPerView = 'auto';
                o.freeMode = { enabled: true };
                o.watchSlidesProgress = true;
                o.spaceBetween = 16;
                break;
            default:
                o.slidesPerView = 1;
                o.slidesPerGroup = 1;
                o.spaceBetween = 16;
                o.breakpoints = {
                    480: { slidesPerView: Math.min(items, 2), slidesPerGroup: Math.min(items, 2) },
                    640: { slidesPerView: Math.min(items, 3), slidesPerGroup: Math.min(items, 3) },
                    768: { slidesPerView: Math.min(items, 4), slidesPerGroup: Math.min(items, 4) },
                    1024: { slidesPerView: items, slidesPerGroup: items }
                };
        }
        return o;
    }

    function init() {
        if (typeof window.Swiper !== 'function') {
            return;
        }
        var list = document.querySelectorAll('[data-ns-swiper]:not(.swiper-initialized)');
        for (var i = 0; i < list.length; i++) {
            var el = list[i];
            var o = options(el);
            var slides = el.querySelectorAll(':scope > .swiper-wrapper > .swiper-slide').length;
            var visible = typeof o.slidesPerView === 'number' ? o.slidesPerView : 1;
            if (o.breakpoints) {
                for (var bp in o.breakpoints) {
                    visible = Math.max(visible, o.breakpoints[bp].slidesPerView || 1);
                }
            }
            // Swiper 14 needs at least two "screens" of slides for loop mode
            if (slides < visible * 2) {
                o.loop = false;
                o.rewind = slides > visible;
            }
            if (slides < 2) {
                o.autoplay = false;
            }
            if (o.autoplay) {
                // thin progress line that shows the time left before the next slide (styled in CSS)
                var bar = document.createElement('div');
                bar.className = 'ns-progress';
                bar.setAttribute('aria-hidden', 'true');
                bar.appendChild(document.createElement('span'));
                el.appendChild(bar);
                o.on = {
                    autoplayTimeLeft: function (swiper, time, progress) {
                        bar.style.setProperty('--ns-progress', String(Math.round((1 - progress) * 1000) / 1000));
                    }
                };
            }
            try {
                new window.Swiper(el, o);
            } catch (e) {
                if (window.console) { window.console.warn('newsstylist: swiper init failed', e); }
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
