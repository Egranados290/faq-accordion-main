const btn_faq = document.querySelectorAll('.faqs');
const content_faq = document.querySelectorAll('.text_faq');

btn_faq.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        const icon = btn.querySelector('.icon_faq');
        const isActive = content_faq[index].classList.contains('active_faq');

        // 🔥 1. Cerrar TODOS los demás FAQ
        content_faq.forEach((element, i) => {
            element.classList.remove('active_faq');
            btn_faq[i].querySelector('.icon_faq').src = "./assets/images/icon-plus.svg";
        });

        // 🔥 2. Solo abrir el que se clickea (si no estaba activo)
        if (!isActive) {
            content_faq[index].classList.add('active_faq');
            icon.src = "./assets/images/icon-minus.svg";
        } else {
            icon.src = "./assets/images/icon-plus.svg";
        }
    });
});