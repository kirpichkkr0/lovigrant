Vue.component('filter-panel', {
    props: ['filters', 'options'],
    template: '#filter-template',
    methods: {
        change: function (field, value) {
            this.$emit('change', field, value);
        }
    }
});
