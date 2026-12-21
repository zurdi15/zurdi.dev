<script setup lang="ts">
defineProps<{
  icon: string;
  section: string;
}>();
</script>
<template>
  <span data-reveal="fade-up" class="d-inline-flex font-weight-regular align-center section-chip panel">
    <v-icon size="15" class="mr-2">{{ icon }}</v-icon
    >{{ $t(`${section}.title`) }}
  </span>
</template>
