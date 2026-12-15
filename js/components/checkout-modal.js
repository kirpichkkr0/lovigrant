// Компонент демонстрационного окна оформления заказа.
Vue.component('checkout-modal', {
    template: `
        <div class="modal-backdrop checkout-backdrop" v-if="$root.checkoutModalOpen" @click.self="$root.closeCheckout()">
            <div class="modal-window checkout-window" role="dialog" aria-modal="true" aria-labelledby="checkout-title">
                <button class="modal-close" type="button" @click="$root.closeCheckout()" aria-label="Закрыть">
                    <img src="media/icons/close.svg" width="18" height="18" alt="">
                </button>
                <h2 id="checkout-title">Подключаем оплату</h2>
                <p>Ищем доступные сервисы оплаты для вашего комбо.</p>
                <div class="payment-loader" role="status" aria-live="polite">
                    <span class="payment-spinner"></span>
                    <strong>Загрузка сервисов оплаты…</strong>
                    <small>Демонстрационная заглушка. Оплата пока не подключена.</small>
                </div>
            </div>
        </div>
    `
});
