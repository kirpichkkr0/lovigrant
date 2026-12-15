// Страница с контактами и кнопкой обращения в поддержку.
var ContactsPage = {
    template: `
        <div>
            <section class="inner-hero">
                <div class="container">
                    <span class="eyebrow">Контакты</span>
                    <h1>Давайте обсудим ваш проект</h1>
                    <p>Расскажите, на каком этапе находится ваша идея и какая поддержка требуется.</p>
                </div>
            </section>
            <section class="section">
                <div class="container">
                    <div class="feature-grid">
                        <article class="feature-card">
                            <div class="feature-icon">
                                <img src="media/icons/mail.svg" width="24" height="24" alt="">
                            </div>
                            <h3>Электронная почта</h3>
                            <p>hello@granthub.example</p>
                        </article>
                        <article class="feature-card">
                            <div class="feature-icon">
                                <img src="media/icons/phone.svg" width="24" height="24" alt="">
                            </div>
                            <h3>Телефон</h3>
                            <p>8 800 555-67-67</p>
                        </article>
                        <article class="feature-card">
                            <div class="feature-icon">
                                <img src="media/icons/clock.svg" width="24" height="24" alt="">
                            </div>
                            <h3>Время работы</h3>
                            <p>Пн–Пт, 09:00–18:00</p>
                        </article>
                    </div>
                    <div class="center-block">
                        <br>
                        <button class="btn btn-primary" type="button" @click="$root.openSupport()">Оставить обращение</button>
                    </div>
                </div>
            </section>
        </div>
    `
};
