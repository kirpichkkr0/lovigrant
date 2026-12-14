Vue.component('support-modal', {
    data: function () {
        return {
            name: '',
            email: '',
            topic: 'Подбор услуги',
            messageText: '',
            notice: '',
            errors: {}
        };
    },
    computed: {
        opened: function () {
            return this.$root.supportModalOpen;
        }
    },
    watch: {
        '$root.supportPrefill': function (value) {
            if (value) {
                this.messageText = value;
            }
        }
    },
    template: '#support-template',
    methods: {
        submitSupport: function () {
            this.errors = {};

            if (this.name.length < 2) {
                this.$set(this.errors, 'name', 'Введите имя (не менее 2 символов).');
            }

            if (!/^\S+@\S+\.\S+$/.test(this.email)) {
                this.$set(this.errors, 'email', 'Введите корректный e-mail.');
            }

            if (this.messageText.length < 15 || this.messageText.length > 1000) {
                this.$set(this.errors, 'messageText', 'Сообщение должно содержать от 15 до 1000 символов.');
            }

            if (Object.keys(this.errors).length === 0) {
                this.notice = 'Обращение заполнено корректно. Отправка отключена в демонстрационной версии.';
            }
        }
    }
});
