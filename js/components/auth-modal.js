// Окно входа и регистрации.
Vue.component('auth-modal', {
    // Храним поля формы и ошибки проверки.
    data() {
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
        // Берём состояние окна из главного приложения.
        opened() {
            return this.$root.authModalOpen;
        }
    },
    watch: {
        // Выбираем форму, которую открыли из личного кабинета.
        '$root.authMode'(value) {
            this.mode = value;
            this.message = '';
            this.errors = {};
        }
    },
    template: `
        <div class="modal-backdrop" v-if="opened" @click.self="$root.closeAuth()">
            <div class="modal-window">
                <button class="modal-close" type="button" @click="$root.closeAuth()" aria-label="Закрыть">
                    <img src="media/icons/close.svg" width="18" height="18" alt="">
                </button>
                <h2>{{ mode === 'login' ? 'Вход в аккаунт' : 'Регистрация' }}</h2>
                <p>{{ mode === 'login' ? 'Введите данные для входа.' : 'Заполните данные для создания аккаунта.' }}</p>
                <div class="auth-switch" :class="{register: mode === 'register'}">
                    <span class="auth-switch-indicator"></span>
                    <button type="button" :class="{active: mode === 'login'}" @click="setMode('login')">Вход</button>
                    <button type="button" :class="{active: mode === 'register'}" @click="setMode('register')">Регистрация</button>
                </div>
                <form @submit.prevent="submitForm" novalidate>
                    <div class="form-field" v-if="mode === 'register'">
                        <label for="auth-name">Имя</label>
                        <input id="auth-name" type="text" v-model.trim="name" placeholder="Как к вам обращаться">
                        <span class="form-error" v-if="errors.name">{{ errors.name }}</span>
                    </div>
                    <div class="form-field">
                        <label for="auth-email">E-mail</label>
                        <input id="auth-email" type="email" v-model.trim="email" placeholder="name@example.com">
                        <span class="form-error" v-if="errors.email">{{ errors.email }}</span>
                    </div>
                    <div class="form-field">
                        <label for="auth-password">Пароль</label>
                        <input id="auth-password" type="password" v-model="password" placeholder="Не менее 8 символов">
                        <span class="form-error" v-if="errors.password">{{ errors.password }}</span>
                    </div>
                    <div class="form-field" v-if="mode === 'register'">
                        <label for="auth-confirm">Повторите пароль</label>
                        <input id="auth-confirm" type="password" v-model="confirmPassword" placeholder="Повторите пароль">
                        <span class="form-error" v-if="errors.confirmPassword">{{ errors.confirmPassword }}</span>
                    </div>
                    <button class="btn btn-primary" type="submit">{{ mode === 'login' ? 'Войти' : 'Зарегистрироваться' }}</button>
                    <div class="modal-message" v-if="message">{{ message }}</div>
                    <p class="form-note">Демонстрационная форма: данные не отправляются на сервер.</p>
                </form>
            </div>
        </div>
    `,
    methods: {
        // При смене формы убираем старые ошибки и сообщение.
        setMode(mode) {
            this.mode = mode;
            this.message = '';
            this.errors = {};
        },
        // Проверяем поля входа или регистрации без отправки на сервер.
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
