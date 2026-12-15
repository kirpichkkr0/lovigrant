// Настройка маршрутов
var router = new VueRouter({
    routes: [
        { path: '/', component: HomePage },
        { path: '/services', component: ServicesPage },
        { path: '/about', component: AboutPage },
        { path: '/contacts', component: ContactsPage }
    ]
});
