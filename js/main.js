// js/main.js

document.addEventListener("DOMContentLoaded", () => {
    
    // --------------------------------------------------------
    // 1. Lenis Smooth Scrolling (التمرير الناعم)
    // --------------------------------------------------------
    let lenis;
    if (typeof Lenis !== 'undefined') {
        lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true,
            mouseMultiplier: 1,
            touchMultiplier: 2,
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }

    // --------------------------------------------------------
    // 2. Scroll Down Button (زر النزول)
    // --------------------------------------------------------
    const scrollDownBtn = document.getElementById('scrollDownBtn');
    
    if (scrollDownBtn) {
        scrollDownBtn.addEventListener('click', (e) => {
            e.preventDefault(); // منع السلوك الافتراضي للرابط
            
            const nextSection = window.innerHeight; // النزول بمقدار ارتفاع الشاشة (Hero Section Height)

            if (typeof lenis !== 'undefined' && lenis) {
                // النزول باستخدام مكتبة Lenis (نعومة أكثر)
                lenis.scrollTo(nextSection, { 
                    duration: 1.5,
                    easing: (t) => 1 - Math.pow(1 - t, 3) 
                });
            } else {
                // بديل: النزول الطبيعي للمتصفح في حالة عدم وجود Lenis
                window.scrollTo({
                    top: nextSection,
                    behavior: 'smooth'
                });
            }
        });
    }

    // --------------------------------------------------------
    // 3. Mobile Menu Toggle (قائمة الموبايل)
    // --------------------------------------------------------
    const menuBtn = document.getElementById('menuBtn');
    const closeMenu = document.getElementById('closeMenu');
    const mobileMenu = document.getElementById('mobileMenu');

    // فتح القائمة
    if(menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.remove('hidden');
            mobileMenu.classList.add('flex');
            document.body.style.overflow = 'hidden'; // منع التمرير في الخلفية
        });
    }

    // إغلاق القائمة من زر الإغلاق
    if(closeMenu && mobileMenu) {
        closeMenu.addEventListener('click', () => {
            closeMobileMenu();
        });
    }

    // إغلاق القائمة عند الضغط على أي رابط بداخلها
    if (mobileMenu) {
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });
    }

    // دالة مساعدة لإغلاق القائمة
    function closeMobileMenu() {
        if(mobileMenu) {
            mobileMenu.classList.add('hidden');
            mobileMenu.classList.remove('flex');
            document.body.style.overflow = 'auto'; // إعادة تفعيل التمرير
        }
    }

    // --------------------------------------------------------
    // 4. Navbar Animation (تغيير خلفية الناف بار عند التمرير)
    // --------------------------------------------------------
    const navbar = document.querySelector('nav');
    if(navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                // عند النزول: خلفية غامقة و Blur
                navbar.classList.add('bg-themeBlack/90', 'backdrop-blur-md', 'border-b', 'border-white/10');
                navbar.classList.remove('bg-transparent', 'bg-gradient-to-b'); // إزالة التدرج الشفاف
            } else {
                // عند العودة للأعلى: شفاف
                navbar.classList.remove('bg-themeBlack/90', 'backdrop-blur-md', 'border-b', 'border-white/10');
                navbar.classList.add('bg-transparent'); // أو إعادته لحالته الأصلية
            }
        });
    }

    // --------------------------------------------------------
    // 5. GSAP Animations (أنيميشن العناصر)
    // --------------------------------------------------------
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
        
        // تحريك العناصر للأعلى عند الظهور (Fade Up)
        const fadeUps = document.querySelectorAll('.fade-up');
        fadeUps.forEach(el => {
            gsap.fromTo(el, 
                { opacity: 0, y: 50 }, // الحالة الابتدائية
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%", // يبدأ الأنيميشن لما العنصر يدخل الشاشة
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

        // تأثير البارالكس للفيديو في الهيدر (Parallax Effect)
        const heroVideo = document.querySelector('.parallax-media');
        if(heroVideo) {
            gsap.to(heroVideo, {
                yPercent: 20, // يتحرك ببطء لأسفل
                ease: "none",
                scrollTrigger: {
                    trigger: "header",
                    start: "top top",
                    end: "bottom top",
                    scrub: true // يربط الحركة بالاسكرول
                }
            });
        }
    }
});