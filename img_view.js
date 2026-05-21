const preview = document.getElementById('img-preview');
const previewImg = preview.querySelector('img');

document.querySelectorAll('.image img').forEach(img => {
    img.addEventListener('mouseenter', () => {
        previewImg.src = img.src;
        previewImg.alt = img.alt;
        preview.style.display = 'block';
    });

    img.addEventListener('mousemove', e => {
        const pad = 20;
        const pw = preview.offsetWidth;
        const ph = preview.offsetHeight;

        let x = e.clientX + pad;
        let y = e.clientY + pad;

        // flip left if it would overflow right edge
        if (x + pw > window.innerWidth - pad) x = e.clientX - pw - pad;
        // flip up if it would overflow bottom edge
        if (y + ph > window.innerHeight - pad) y = e.clientY - ph - pad;

        preview.style.left = x + 'px';
        preview.style.top  = y + 'px';
    });

    img.addEventListener('mouseleave', () => {
        preview.style.display = 'none';
    });
});