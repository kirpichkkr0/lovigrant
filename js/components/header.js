// Шапка сайта с навигацией и личным кабинетом.
Vue.component('site-header', {
    // Запоминаем, какие меню открыты.
    data: function () {
        return {
            profileMenuOpen: false,
            mobileMenuOpen: false
        };
    },
    template: `
        <header class="site-header">
            <div class="container header-inner">
                <router-link class="logo" to="/">
                    <picture>
                        <source media="(max-width: 420px)" srcset="media/logo_min.svg">
                        <img src="media/logo_big.svg" alt="Лови Грант">
                    </picture>
                </router-link>

                <button class="menu-toggle" type="button" @click="mobileMenuOpen = !mobileMenuOpen">
                    <img src="media/icons/menu.svg" width="24" height="24" alt="Меню">
                </button>

                <nav class="main-nav" :class="{open: mobileMenuOpen}">
                    <router-link to="/" @click.native="mobileMenuOpen = false">Главная</router-link>
                    <router-link to="/services" @click.native="mobileMenuOpen = false">Каталог услуг</router-link>
                    <router-link to="/about" @click.native="mobileMenuOpen = false">О платформе</router-link>
                    <router-link to="/contacts" @click.native="mobileMenuOpen = false">Контакты</router-link>
                </nav>

                <div class="profile-wrap">
                    <button class="btn btn-outline" type="button" @click="profileMenuOpen = !profileMenuOpen">
                        Личный кабинет
                    </button>
                    <div class="profile-menu" v-if="profileMenuOpen">
                        <button type="button" @click="$root.openAuth('login'); profileMenuOpen = false">Войти</button>
                        <button type="button" @click="$root.openAuth('register'); profileMenuOpen = false">Регистрация</button>
                        <button type="button" @click="$root.openSupport(); profileMenuOpen = false">Поддержка</button>
                    </div>
                </div>
            </div>
        </header>
    `
});
