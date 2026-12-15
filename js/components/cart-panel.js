// Компонент отображения корзины выбранных услуг.
// Данные и методы корзины находятся в корневом Vue-приложении.
Vue.component('cart-panel', {
    template: `
        <section class="cart-panel">
            <div class="cart-heading">
                <div>
                    <span class="eyebrow">Ваше комбо</span>
                    <h2>Корзина услуг</h2>
                </div>
                <span class="cart-count">{{ $root.cart.length }} / 6+</span>
            </div>

            <div class="cart-empty" v-if="$root.cart.length === 0">
                Добавьте услуги из каталога — здесь появится ваше комбо.
            </div>

            <div class="cart-items" v-else>
                <div class="cart-item" v-for="item in $root.cart" :key="item.id">
                    <div>
                        <strong>{{ item.title }}</strong>
                        <span>{{ item.price.toLocaleString('ru-RU') }} ₽</span>
                    </div>
                    <button class="cart-remove" type="button" @click="$root.removeFromCart(item.id)" aria-label="Убрать услугу из корзины">
                        <img src="media/icons/close.svg" width="18" height="18" alt="">
                    </button>
                </div>
            </div>

            <div class="cart-discount-info">
                <span :class="{active: $root.cart.length >= 3}">3 услуги — скидка 10%</span>
                <span :class="{active: $root.cart.length >= 6}">6 услуг — скидка 20%</span>
            </div>

            <div class="cart-total" v-if="$root.cart.length > 0">
                <div><span>Сумма</span><strong>{{ $root.cartSubtotal.toLocaleString('ru-RU') }} ₽</strong></div>
                <div><span>Скидка ({{ $root.cartDiscountPercent }}%)</span><strong>−{{ $root.cartDiscountAmount.toLocaleString('ru-RU') }} ₽</strong></div>
                <div class="cart-final"><span>Итого</span><strong>{{ $root.cartTotal.toLocaleString('ru-RU') }} ₽</strong></div>
            </div>

            <button class="btn btn-primary cart-checkout" type="button"
                :disabled="$root.cart.length === 0" @click="$root.openCheckout()">
                Оформить комбо
            </button>
        </section>
    `
});
