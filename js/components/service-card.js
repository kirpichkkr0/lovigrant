// Одна карточка услуги для главной страницы и каталога.
Vue.component('service-card', {
    props: ['service'],
    template: `
        <article class="service-card">
            <div class="service-card-top">
                <span class="service-type">{{ service.type }}</span>
                <span class="service-popular" v-if="service.popular">
                    <img src="media/icons/star.svg" width="14" height="14" alt="">
                    Популярное
                </span>
            </div>
            <h3>{{ service.title }}</h3>
            <p>{{ service.description }}</p>
            <div>
                <span>Фонд: {{ service.fund }}</span>
                <span>Отрасль: {{ service.science }}</span>
                <span>Этап: {{ service.stage }}</span>
                <span>Формат: {{ service.format }}</span>
            </div>
            <div class="service-tags">
                <span v-for="tag in service.tags" :key="tag">{{ tag }}</span>
            </div>
            <div class="service-card-bottom">
                <div class="service-price">
                    <strong>{{ service.price.toLocaleString('ru-RU') }} ₽</strong>
                    <small>{{ service.duration }}</small>
                </div>
                <div class="service-card-actions">
                    <button class="btn btn-outline" type="button" @click="$root.requestService(service)">Подробнее</button>
                    <button class="btn btn-primary" type="button"
                        :disabled="$root.isInCart(service)"
                        @click="addToCart">
                        {{ $root.isInCart(service) ? 'В корзине' : 'Добавить в корзину' }}
                    </button>
                </div>
            </div>
        </article>
    `,
    methods: {
        // Передаём услугу из карточки в общую корзину.
        addToCart: function () {
            this.$root.addToCart(this.service);
        }
    }
});
