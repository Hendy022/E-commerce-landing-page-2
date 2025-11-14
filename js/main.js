document.addEventListener('DOMContentLoaded', function () {
    // Language switching functionality
    const langArBtn = document.getElementById('lang-ar');
    const langEnBtn = document.getElementById('lang-en');

    const arElements = document.querySelectorAll('.lang-ar');
    const enElements = document.querySelectorAll('.lang-en');

    langArBtn.addEventListener('click', function () {
        langArBtn.classList.add('active');
        langEnBtn.classList.remove('active');

        arElements.forEach(el => {
            el.style.display = 'block';
        });

        enElements.forEach(el => {
            el.style.display = 'none';
        });

        document.documentElement.dir = 'rtl';
        document.documentElement.lang = 'ar';
    });

    langEnBtn.addEventListener('click', function () {
        langEnBtn.classList.add('active');
        langArBtn.classList.remove('active');

        enElements.forEach(el => {
            el.style.display = 'block';
        });

        arElements.forEach(el => {
            el.style.display = 'none';
        });

        document.documentElement.dir = 'ltr';
        document.documentElement.lang = 'en';
    });
});