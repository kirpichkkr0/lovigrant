// Загрузка услуг из JSON-файла
var servicesMixin = {
    // До загрузки JSON список услуг пустой.
    data() {
        return {
            services: []
        };
    },

    // При запуске сайта загружаем услуги.
    created() {
        this.loadServices();
    },

    methods: {
        // Запрашиваем список услуг из файла JSON.
        loadServices() {
            var self = this;

            $.getJSON('data/services.json')
                // Передаём полученные данные в каталог.
                .done(function handleServicesLoaded(data) {
                    self.services = data;
                })
                // Если файл не открылся, выводим ошибку в консоль.
                .fail(function handleServicesError() {
                    console.log('Не удалось загрузить data/services.json');
                });
        }
    }
};
