
// Загрузка услуг из JSON-файла
var servicesMixin = {
    data() {
        return {
            services: [],
            dataLoaded: false,
            dataError: false
        };
    },

    created() {
        this.loadServices();
    },

    methods: {
        loadServices() {
            var self = this;

            // Загружаем список услуг
            $.getJSON('data/services.json')
                .done(function handleServicesLoaded(data) {
                    self.services = data;
                    self.dataLoaded = true;
                })
                .fail(function handleServicesError() {
                    self.dataError = true;
                    console.log('Не удалось загрузить data/services.json');
                });
        }
    }
};
