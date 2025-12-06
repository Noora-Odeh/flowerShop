// زر SHOP BEST SELLERS
document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("shopButton");
    if (btn) {
        btn.addEventListener("click", function () {
            alert("Coming Soon! 🌸 Explore our flower collections soon.");
        });
    }
});

// من هنا كود الـ preloader مع انتظار الفيديو
(function () {
    const MIN_SHOW_MS = 3000; // أقل مدة لظهور شاشة التحميل (3 ثواني تقريباً)
    const start = performance.now();
    let done = false;

    const video = document.querySelector(".background-video");

    function finish() {
        if (done) return;
        done = true;

        const elapsed = performance.now() - start;
        const wait = Math.max(0, MIN_SHOW_MS - elapsed);

        setTimeout(() => {
            document.body.classList.add("loaded");
        }, wait);
    }

    // لو الفيديو موجود، نخلي الإخفاء بعد ما يصير جاهز
    if (video) {
        if (video.readyState >= 3) {
            // الفيديو جاهز أصلاً
            finish();
        } else {
            // نستنى لحد ما يصير الفيديو قابل للتشغيل
            video.addEventListener("canplay", finish, { once: true });

            // أمان: لو النت بطيء أو الفيديو ما أعطى canplay
            setTimeout(finish, 7000); // ماكس 7 ثواني وبتختفي شاشة التحميل على أي حال
        }
    } else {
        // ما في فيديو (احتياطاً)
        window.addEventListener("load", finish);
    }
})();
