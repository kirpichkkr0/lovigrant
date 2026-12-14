Vue.component('service-card', {
    props: ['service'],
    template: '#service-card-template',
    methods: {
        addToCart: function () {
            this.$root.addToCart(this.service);
        }
    }
});
