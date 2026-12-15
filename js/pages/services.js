// Каталог с фильтрами, корзиной и карточками услуг.
var ServicesPage = {
    template: `
        <div>
            <section class="inner-hero">
                <div class="container">
                    <span class="eyebrow">Каталог Лови Грант</span>
                    <h1>Услуги для вашего проекта</h1>
                    <p>Подберите экспертную поддержку по типу услуги, фонду, отрасли науки, этапу работы и бюджету.</p>
                </div>
            </section>
            <section class="section">
                <div class="container catalog-layout">
                    <filter-panel :filters="filters" :options="options" @change="changeFilter" @reset="resetFilters"></filter-panel>
                    <div>
                        <cart-panel></cart-panel>

                        <div class="catalog-top">
                            <p>Найдено услуг: <strong>{{ filteredServices.length }}</strong> из {{ $root.services.length }}</p>
                            <p>Фильтры применяются одновременно</p>
                        </div>
                        <div class="service-grid">
                            <service-card v-for="service in filteredServices" :key="service.id" :service="service"></service-card>
                            <div class="empty-state" v-if="filteredServices.length === 0">По заданным параметрам ничего не найдено. Попробуйте изменить фильтры.</div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    `,
    mixins: [serviceFilters]
};
