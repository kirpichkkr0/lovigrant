// Форма обращения в поддержку.
Vue.component('support-modal', {
    // Храним текст обращения и данные пользователя.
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
        // Берём состояние окна из главного приложения.
        opened: function () {
            return this.$root.supportModalOpen;
        }
    },
    watch: {
        // Подставляем в форму текст из выбранной карточки.
        '$root.supportPrefill': function (value) {
            if (value) {
                this.messageText = value;
            }
        }
    },
    template: `
        <div class="modal-backdrop" v-if="opened" @click.self="$root.closeSupport()">
            <div class="modal-window">
                <button class="modal-close" type="button" @click="$root.closeSupport()" aria-label="Закрыть">
                    <img src="media/icons/close.svg" width="18" height="18" alt="">
                </button>
                <h2>Поддержка Лови Грант</h2>
                <p>Опишите задачу — поможем выбрать подходящую услугу.</p>
                <form @submit.prevent="submitSupport" novalidate>
                    <div class="form-field">
                        <label for="support-name">Ваше имя</label>
                        <input id="support-name" v-model.trim="name" type="text" placeholder="Имя">
                        <span class="form-error" v-if="errors.name">{{ errors.name }}</span>
                    </div>
                    <div class="form-field">
                        <label for="support-email">E-mail</label>
                        <input id="support-email" v-model.trim="email" type="email" placeholder="name@example.com">
                        <span class="form-error" v-if="errors.email">{{ errors.email }}</span>
                    </div>
                    <div class="form-field">
                        <label for="support-topic">Тема обращения</label>
                        <select id="support-topic" v-model="topic">
                            <option>Подбор услуги</option>
                            <option>Вопрос по фондам</option>
                            <option>Аудит проекта</option>
                            <option>Техническая поддержка</option>
                            <option>Другое</option>
                        </select>
                    </div>
                    <div class="form-field">
                        <label for="support-message">Сообщение</label>
                        <textarea id="support-message" v-model.trim="messageText" placeholder="Расскажите о вашем проекте и задаче..."></textarea>
                        <span class="form-error" v-if="errors.messageText">{{ errors.messageText }}</span>
                    </div>
                    <button class="btn btn-primary" type="submit">Отправить обращение</button>
                    <div class="modal-message" v-if="notice">{{ notice }}</div>
                    <p class="form-note">Демонстрационная форма: обращение не отправляется на сервер.</p>
                </form>
            </div>
        </div>
    `,
    methods: {
        // Проверяем имя, почту и длину обращения.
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
