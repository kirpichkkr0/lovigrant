
// Компоненты страниц используют HTML-шаблоны из index.html.

var HomePage = {
    template: '#home-template',

    computed: {
        popularServices: function () {
            return this.$root.services.filter(function (item) {
                return item.popular;
            }).slice(0, 4);
        }
    }
};

var ServicesPage = {
    template: '#services-template',
    mixins: [serviceFilters]
};

var AboutPage = {
    template: '#about-template'
};

var ContactsPage = {
    template: '#contacts-template'
};

// Настройка маршрутов
var router = new VueRouter({
    routes: [
        { path: '/', component: HomePage },
        { path: '/services', component: ServicesPage },
        { path: '/about', component: AboutPage },
        { path: '/contacts', component: ContactsPage }
    ]
});
