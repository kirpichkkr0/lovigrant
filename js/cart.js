// Управление корзиной и оформлением заказа
var cartMixin = {
    // Храним выбранные услуги и состояние окна оплаты.
    data() {
        return {
            cart: [],
            checkoutModalOpen: false
        };
    },

    computed: {
        // Стоимость всех услуг без скидки
        cartSubtotal() {
            var total = 0;
            var i;

            for (i = 0; i < this.cart.length; i++) {
                total += Number(this.cart[i].price);
            }

            return total;
        },

        // Размер скидки в процентах
        cartDiscountPercent() {
            if (this.cart.length >= 6) {
                return 20;
            }

            if (this.cart.length >= 3) {
                return 10;
            }

            return 0;
        },

        // Размер скидки в рублях
        cartDiscountAmount() {
            return Math.round(
                this.cartSubtotal * this.cartDiscountPercent / 100
            );
        },

        // Итоговая стоимость
        cartTotal() {
            return this.cartSubtotal - this.cartDiscountAmount;
        }
    },

    methods: {
        // Проверка наличия услуги в корзине
        isInCart(service) {
            var i;

            for (i = 0; i < this.cart.length; i++) {
                if (this.cart[i].id === service.id) {
                    return true;
                }
            }

            return false;
        },

        // Добавление услуги
        addToCart(service) {
            if (!this.isInCart(service)) {
                this.cart.push(service);
            }
        },

        // Удаление услуги
        removeFromCart(serviceId) {
            // Оставляем услуги с другими id.
            this.cart = this.cart.filter(function isNotRemoved(item) {
                return item.id !== serviceId;
            });
        },

        // Открытие оформления заказа
        openCheckout() {
            if (this.cart.length > 0) {
                this.checkoutModalOpen = true;
            }
        },

        // Закрытие оформления заказа
        closeCheckout() {
            this.checkoutModalOpen = false;
        }
    }
};
