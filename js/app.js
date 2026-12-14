
// Создание основного Vue-приложения
var app = new Vue({
    el: '#app',

    router: router,

    mixins: [
        servicesMixin,
        modalsMixin,
        cartMixin
    ]
});
