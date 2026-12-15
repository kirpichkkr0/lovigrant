// Управление модальными окнами
var modalsMixin = {
    // Запоминаем открытое окно, режим входа и текст обращения.
    data() {
        return {
            authModalOpen: false,
            authMode: 'login',
            supportModalOpen: false,
            supportPrefill: ''
        };
    },

    methods: {
        // Открываем вход или регистрацию и закрываем поддержку.
        openAuth(mode) {
            this.authMode = mode;
            this.authModalOpen = true;
            this.supportModalOpen = false;
        },

        // Закрываем окно входа и регистрации.
        closeAuth() {
            this.authModalOpen = false;
        },

        // Показываем форму поддержки и закрываем вход.
        openSupport() {
            this.supportModalOpen = true;
            this.authModalOpen = false;
        },

        // Закрываем форму поддержки.
        closeSupport() {
            this.supportModalOpen = false;
        },

        // Подставляем название услуги в обращение по кнопке «Подробнее».
        requestService(service) {
            this.supportPrefill =
                'Меня интересует услуга: ' + service.title +
                '. Прошу связаться со мной и рассказать об условиях.';

            this.openSupport();
        }
    }
};
