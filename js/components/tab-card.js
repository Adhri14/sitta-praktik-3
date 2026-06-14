export const TabCard = {
    props: ['title', 'icons', 'isActive'],
    emits: ['click'],
    data() {
        return {
        }
    },
    template: `
        <a type="button" class="card" @click="this.$emit('click')" :class="{'active': isActive}">
            <div class="icon-box">
                <i :data-feather="icons"></i>
            </div>
            <h3 class="title">
                {{ title }}
            </h3>
        </a>
    `
}