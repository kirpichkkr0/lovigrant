Vue.component('auth-modal', {
    data: function () {
        return {
            mode: 'login',
            name: '',
            email: '',
            password: '',
            confirmPassword: '',
            message: '',
            errors: {}
        };
    },
    computed: {
        opened: function () {
            return this.$root.authModalOpen;
        }
    },
    watch: {
        '$root.authMode': function (value) {
            this.mode = value;
            this.message = '';
            this.errors = {};
        }
    },
    template: '#auth-template',
    methods: {
        setMode: function (mode) {
            this.mode = mode;
            this.message = '';
            this.errors = {};
        },
        submitForm() {
            this.errors = {};

            if (this.mode === 'register' && this.name.length < 2) {
                this.$set(this.errors, 'name', 'Введите имя (не менее 2 символов).');
            }

            if (!/^\S+@\S+\.\S+$/.test(this.email)) {
                this.$set(this.errors, 'email', 'Введите корректный e-mail.');
            }

            if (this.password.length < 8) {
                this.$set(this.errors, 'password', 'Пароль должен содержать не менее 8 символов.');
            }

            if (this.mode === 'register' && this.password !== this.confirmPassword) {
                this.$set(this.errors, 'confirmPassword', 'Пароли не совпадают.');
            }

            if (Object.keys(this.errors).length === 0) {
                this.message = 'Проверка пройдена. Это демонстрационная версия сайта.';
            }
        }
    }
});
