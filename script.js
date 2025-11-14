document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger-menu');
    const navLinks = document.querySelector('.nav-links');
    const header = document.querySelector('.main-header');

    // وظيفة فتح/إغلاق قائمة الجوال (Hamburger Menu)
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // وظيفة التمرير لتغيير مظهر الهيدر (Sticky Header effect)
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.padding = '10px 0';
                header.style.boxShadow = '0 4px 10px rgba(0, 0, 0, 0.15)';
            } else {
                header.style.padding = '15px 0';
                header.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
            }
        });
    }

    // إضافة حركة سلسة لأشرطة التقدم في صفحة 'من أنا'
    const aboutSection = document.querySelector('.about-section');
    if (aboutSection) {
        // Observer لمراقبة متى يدخل القسم حيز الرؤية
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const progressBars = document.querySelectorAll('.progress-bar');
                    progressBars.forEach(bar => {
                        const width = bar.style.width;
                        bar.style.width = '0%';
                        setTimeout(() => {
                            bar.style.width = width;
                        }, 300);
                    });
                    observer.disconnect();
                }
            });
        }, { threshold: 0.5 });

        observer.observe(aboutSection);
    }
});