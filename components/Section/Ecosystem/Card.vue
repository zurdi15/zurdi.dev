<script setup lang="ts">
import type { EcosystemApp } from "~/utils/ecosystem";

defineProps<{ app: EcosystemApp; delay: number }>();
</script>
<template>
  <a
    :href="app.repo"
    target="_blank"
    rel="noopener noreferrer"
    class="app-card glass d-flex flex-column h-100 pa-6"
    data-aos="fade-up"
    :data-aos-delay="delay"
  >
    <div class="d-flex align-center mb-4">
      <img :src="app.logo" :alt="`${app.name} logo`" class="app-logo" width="48" height="48" loading="lazy" />
      <div class="ml-4 min-w-0">
        <p class="app-name text-h6 font-weight-regular">{{ app.name }}</p>
        <p v-if="app.upstream" class="app-upstream text-grey">
          {{ $t("ecosystem.fork-of", { upstream: app.upstream.name }) }}
        </p>
      </div>
      <v-icon class="app-arrow ml-auto" size="20">mdi-arrow-top-right</v-icon>
    </div>
    <p class="app-description text-grey mb-5">
      {{ $t(`ecosystem.apps.${app.key}`) }}
    </p>
    <div class="d-flex flex-wrap ga-2 mt-auto">
      <span v-for="platform in app.platforms" :key="platform" class="app-tag app-tag--platform">
        {{ platform }}
      </span>
      <span v-for="tech in app.stack" :key="tech" class="app-tag">{{ tech }}</span>
    </div>
  </a>
</template>
<style scoped>
.app-card {
  border: 1px solid var(--v-theme-gray2);
  border-radius: 30px;
  color: inherit;
  text-decoration: none;
  transition:
    border-color 0.3s ease,
    transform 0.3s ease;
}
.app-card:hover,
.app-card:focus-visible {
  border-color: var(--v-theme-primary);
  transform: translateY(-4px);
  outline: none;
}
.app-logo {
  border-radius: 12px;
  flex-shrink: 0;
}
.app-name {
  line-height: 1.2;
  transition: color 0.3s ease;
}
.app-card:hover .app-name,
.app-card:focus-visible .app-name {
  color: var(--v-theme-primary);
}
.app-upstream {
  font-size: 12px;
}
.app-arrow {
  color: var(--v-theme-gray1);
  transition:
    color 0.3s ease,
    transform 0.3s ease;
}
.app-card:hover .app-arrow,
.app-card:focus-visible .app-arrow {
  color: var(--v-theme-primary);
  transform: translate(2px, -2px);
}
.app-description {
  font-size: 15px;
  line-height: 1.6;
}
.app-tag {
  border: 1px solid var(--v-theme-gray2);
  border-radius: 30px;
  color: var(--v-theme-gray1);
  font-size: 12px;
  padding: 2px 10px;
}
.app-tag--platform {
  border-color: var(--v-theme-primary);
  color: var(--v-theme-primary);
}
.min-w-0 {
  min-width: 0;
}
</style>
