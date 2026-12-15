// Подвал с контактами и ссылками на страницы.
Vue.component('site-footer', {
    template: `
        <footer class="site-footer">
            <div class="container">
                <div class="footer-grid">
                    <div>
                        <router-link class="logo" to="/">
                            <img src="media/logo_min.svg" alt="">
                            <span>Лови Грант</span>
                        </router-link>
                        <p>Платформа для поиска экспертной поддержки научных и инновационных проектов.</p>
                    </div>
                    <div>
                        <h3>Разделы</h3>
                        <div class="footer-links">
                            <router-link to="/services">Каталог услуг</router-link>
                            <router-link to="/about">О платформе</router-link>
                            <router-link to="/contacts">Контакты</router-link>
                        </div>
                    </div>
                    <div>
                        <h3>Связаться с нами</h3>
                        <div class="footer-links">
                            <a href="mailto:hello@granthub.example">hello@granthub.example</a>
                            <a href="tel:+78005553535">8 800 555-35-35</a>
                            <a href="#" @click.prevent="$root.openSupport()">Задать вопрос</a>
                        </div>
                    </div>
                </div>
                <div class="footer-bottom">© 2026 Лови Грант. Учебный демонстрационный проект.</div>
            </div>
        </footer>
    `
});
