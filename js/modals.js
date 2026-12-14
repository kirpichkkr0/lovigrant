
// Управление модальными окнами
var modalsMixin = {
    data() {
        return {
            authModalOpen: false,
            authMode: 'login',
            supportModalOpen: false,
            supportPrefill: ''
        };
    },

    methods: {
        openAuth(mode) {
            this.authMode = mode;
            this.authModalOpen = true;
            this.supportModalOpen = false;
        },

        closeAuth() {
            this.authModalOpen = false;
        },

        openSupport() {
            this.supportModalOpen = true;
            this.authModalOpen = false;
        },

        closeSupport() {
            this.supportModalOpen = false;
        },

        requestService(service) {
            this.supportPrefill =
                'Меня интересует услуга: ' + service.title +
                '. Прошу связаться со мной и рассказать об условиях.';

            this.openSupport();
        }
    }
};
