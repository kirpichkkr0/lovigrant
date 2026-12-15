// Главная страница с популярными услугами и вопросами.
var HomePage = {
    template: `
        <div>
            <section class="hero">
                <div class="container hero-grid">
                    <div>
                        <span class="hero-label">Экспертная поддержка научных инициатив</span>
                        <h1 class="white">От научной идеи – <br> к грантовому финансированию</h1>
                        <p>Находите специалистов для подготовки заявок, аудита проектов и сопровождения на конкурсах научных и инновационных фондов.</p>
                        <div class="hero-actions">
                            <router-link class="btn btn-primary" to="/services">Подобрать услугу</router-link>
                            <button class="btn btn-light" type="button" @click="$root.openSupport()">Получить консультацию</button>
                        </div>
                        <div class="stats-row">
                            <div class="white stat-item"><strong>24</strong><span>услуги в каталоге</span></div>
                            <div class="white stat-item"><strong>7+</strong><span>типов фондов</span></div>
                            <div class="white stat-item"><strong>3</strong><span>формата поддержки</span></div>
                        </div>
                    </div>

                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div class="section-heading">
                        <span class="eyebrow">Возможности платформы</span>
                        <h2>Поддержка на каждом этапе грантового проекта</h2>
                        <p>Выберите нужный формат работы — от первой консультации до экспертной проверки готовой заявки.</p>
                    </div>
                    <div class="feature-grid">
                        <article class="feature-card">
                            <div class="feature-icon">
                                <img src="media/icons/search.svg" width="24" height="24" alt="">
                            </div>
                            <h3>Консалтинг</h3>
                            <p>Подбор фонда, анализ условий конкурса и консультации по развитию идеи проекта.</p>
                        </article>
                        <article class="feature-card">
                            <div class="feature-icon">
                                <img src="media/icons/audit.svg" width="24" height="24" alt="">
                            </div>
                            <h3>Аудит проектов</h3>
                            <p>Проверка заявки, бюджета, календарного плана и соответствия критериям конкурса.</p>
                        </article>
                        <article class="feature-card">
                            <div class="feature-icon">
                                <img src="media/icons/growth.svg" width="24" height="24" alt="">
                            </div>
                            <h3>Сопровождение</h3>
                            <p>Комплексная работа над заявкой и поддержка до момента её подачи.</p>
                        </article>
                    </div>
                </div>
            </section>

            <section class="section section-white">
                <div class="container">
                    <div class="section-heading">
                        <span class="eyebrow">Каталог</span>
                        <h2>Популярные услуги</h2>
                        <p>Несколько востребованных направлений для быстрого старта.</p>
                    </div>
                    <div class="service-grid">
                        <service-card v-for="service in popularServices" :key="service.id" :service="service"></service-card>
                    </div>
                    <div class="center-block">
                        <br>
                        <router-link class="btn btn-primary" to="/services">Открыть весь каталог</router-link>
                    </div>
                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div class="section-heading">
                        <span class="eyebrow">Простой процесс</span>
                        <h2>Как работает Лови Грант</h2>
                        <p>Понятная последовательность от постановки задачи до выбора специалиста.</p>
                    </div>
                    <div class="steps-grid">
                        <article class="step-card"><h3>Определите задачу</h3>
                            <p>Выберите фонд, направление науки и этап подготовки проекта.</p>
                        </article>
                        <article class="step-card"><h3>Найдите услугу</h3>
                            <p>Используйте фильтры каталога и сравните предложения.</p>
                        </article>
                        <article class="step-card"><h3>Оставьте заявку</h3>
                            <p>Расскажите о проекте и уточните детали.</p>
                        </article>
                        <article class="step-card"><h3>Начните работу</h3>
                            <p>Согласуйте план и получите экспертную поддержку.</p>
                        </article>
                    </div>
                </div>
            </section>

            <section class="section section-white">
                <div class="container">
                    <div class="section-heading"><span class="eyebrow">Вопросы и ответы</span><h2>Что важно знать перед началом</h2></div>
                    <faq-list></faq-list>
                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div class="cta-band">
                        <div><h2>Не знаете, с чего начать?</h2><p>Опишите идею проекта — поможем определить следующий шаг.</p></div>
                        <button class="btn btn-light" type="button" @click="$root.openSupport()">Связаться с нами</button>
                    </div>
                </div>
            </section>
        </div>
    `,

    computed: {
        // Показываем на главной до четырёх популярных услуг.
        popularServices() {
            // Проверяем каждую услугу из общего списка.
            return this.$root.services.filter(function (item) {
                return item.popular;
            }).slice(0, 4);
        }
    }
};
