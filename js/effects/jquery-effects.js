// Эффекты jQuery запускаются после загрузки HTML.
$(document).ready(function () {
    // Плавное открытие и закрытие ответов FAQ.
    $(document).on('click', '.faq-question', function () {
        $(this).next('.faq-answer').slideToggle(250);
    });

    // эффект при наведении на карточки.
    $(document).on('mouseenter', '.service-card', function () {
        $(this).addClass('feature-card-hover');
    });

    $(document).on('mouseleave', '.service-card', function () {
        $(this).removeClass('feature-card-hover');
    });
});
