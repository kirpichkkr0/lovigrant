// Логика фильтрации услуг каталога
var serviceFilters = {
    // Храним выбранные фильтры и варианты для списков.
    data: function () {
        return {
            filters: {
                search: '',
                type: '',
                fund: '',
                science: '',
                stage: '',
                format: '',
                priceFrom: '',
                priceTo: '',
                popular: false
            },
            options: {
                types: [],
                funds: [],
                sciences: [],
                stages: [],
                formats: []
            }
        };
    },

    // При открытии каталога заполняем списки фильтров.
    created: function () {
        this.makeOptions();
    },

    watch: {
        // Обновляем списки, если услуги загрузились после открытия каталога.
        '$root.services': function () {
            this.makeOptions();
        }
    },

    computed: {
        // Оставляем услуги, которые подходят под все выбранные условия.
        filteredServices: function () {
            var self = this;

            // Проверяем каждую услугу из общего списка.
            return this.$root.services.filter(function (item) {
                var text = item.title + ' ' + item.description + ' ' +
                    item.fund + ' ' + item.science + ' ' + item.tags.join(' ');

                text = text.toLowerCase();

                if (self.filters.search &&
                    text.indexOf(self.filters.search.toLowerCase()) === -1) {
                    return false;
                }

                if (self.filters.type && item.type !== self.filters.type) return false;
                if (self.filters.fund && item.fund !== self.filters.fund) return false;
                if (self.filters.science && item.science !== self.filters.science) return false;
                if (self.filters.stage && item.stage !== self.filters.stage) return false;
                if (self.filters.format && item.format !== self.filters.format) return false;

                if (self.filters.priceFrom &&
                    item.price < Number(self.filters.priceFrom)) return false;

                if (self.filters.priceTo &&
                    item.price > Number(self.filters.priceTo)) return false;

                if (self.filters.popular && !item.popular) return false;

                return true;
            });
        }
    },

    methods: {
        // Собираем варианты для выпадающих списков без повторений.
        makeOptions: function () {
            var list = this.$root.services;
            var types = [];
            var funds = [];
            var sciences = [];
            var stages = [];
            var formats = [];
            var i;

            for (i = 0; i < list.length; i++) {
                if (types.indexOf(list[i].type) === -1) types.push(list[i].type);
                if (funds.indexOf(list[i].fund) === -1) funds.push(list[i].fund);
                if (sciences.indexOf(list[i].science) === -1) sciences.push(list[i].science);
                if (stages.indexOf(list[i].stage) === -1) stages.push(list[i].stage);
                if (formats.indexOf(list[i].format) === -1) formats.push(list[i].format);
            }

            types.sort();
            funds.sort();
            sciences.sort();
            stages.sort();
            formats.sort();

            this.options.types = types;
            this.options.funds = funds;
            this.options.sciences = sciences;
            this.options.stages = stages;
            this.options.formats = formats;
        },

        // Меняем только тот фильтр, который выбрал пользователь.
        changeFilter: function (field, value) {
            this.filters[field] = value;
        },

        // Сбрасываем поля поиска и снова показываем весь каталог.
        resetFilters: function () {
            this.filters = {
                search: '',
                type: '',
                fund: '',
                science: '',
                stage: '',
                format: '',
                priceFrom: '',
                priceTo: '',
                popular: false
            };
        }
    }
};
