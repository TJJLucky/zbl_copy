<template>
    <div class="Credibility">
        <div class="credibilityMain">
            <CredibilityTitle></CredibilityTitle>
            <CredibilityContent></CredibilityContent>
        </div>
    </div>
</template>

<script setup lang="js">
import CredibilityTitle from './components/CredibilityTitle/index.vue'
import CredibilityContent from './components/CredibilityContent/index.vue'
</script>

<style scoped lang="scss">
.Credibility {
    background-color: $bg-secondary;
    display: flex;
    justify-content: center;


    .credibilityMain {
        width: $container-width;
        min-width: $container-width;
    }
}
</style>