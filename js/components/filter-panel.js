// Панель передаёт выбранные фильтры странице каталога.
Vue.component('filter-panel', {
    props: ['filters', 'options'],
    template: `
        <aside class="filter-panel">
            <h3>Фильтры каталога</h3>
            <div class="filter-group">
                <label for="filter-search">Поиск по услугам</label>
                <input id="filter-search" type="text" placeholder="Название, фонд, тема..." :value="filters.search" @input="change('search', $event.target.value)">
            </div>
            <div class="filter-group">
                <label for="filter-type">Тип услуги</label>
                <select id="filter-type" :value="filters.type" @change="change('type', $event.target.value)">
                    <option value="">Все типы</option>
                    <option v-for="item in options.types" :key="item">{{ item }}</option>
                </select>
            </div>
            <div class="filter-group">
                <label for="filter-fund">Фонд</label>
                <select id="filter-fund" :value="filters.fund" @change="change('fund', $event.target.value)">
                    <option value="">Все фонды</option>
                    <option v-for="item in options.funds" :key="item">{{ item }}</option>
                </select>
            </div>
            <div class="filter-group">
                <label for="filter-science">Отрасль науки</label>
                <select id="filter-science" :value="filters.science" @change="change('science', $event.target.value)">
                    <option value="">Все отрасли</option>
                    <option v-for="item in options.sciences" :key="item">{{ item }}</option>
                </select>
            </div>
            <div class="filter-group">
                <label for="filter-stage">Этап работы</label>
                <select id="filter-stage" :value="filters.stage" @change="change('stage', $event.target.value)">
                    <option value="">Любой этап</option>
                    <option v-for="item in options.stages" :key="item">{{ item }}</option>
                </select>
            </div>
            <div class="filter-group">
                <label for="filter-format">Формат услуги</label>
                <select id="filter-format" :value="filters.format" @change="change('format', $event.target.value)">
                    <option value="">Любой формат</option>
                    <option v-for="item in options.formats" :key="item">{{ item }}</option>
                </select>
            </div>
            <div class="filter-group">
                <label>Стоимость, ₽</label>
                <input type="number" min="0" placeholder="От" :value="filters.priceFrom" @input="change('priceFrom', $event.target.value)">
                <input type="number" min="0" placeholder="До" :value="filters.priceTo" @input="change('priceTo', $event.target.value)">
            </div>
            <div class="filter-group">
                <label class="filter-check">
                    <input type="checkbox" :checked="filters.popular" @change="change('popular', $event.target.checked)">
                    Только популярные
                </label>
            </div>
            <button class="btn btn-outline" type="button" @click="$emit('reset')">Сбросить фильтры</button>
        </aside>
    `,
    methods: {
        // Передаём название поля и его новое значение в каталог.
        change: function (field, value) {
            this.$emit('change', field, value);
        }
    }
});
