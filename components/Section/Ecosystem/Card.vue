<script setup lang="ts">
import type { EcosystemApp } from "~/utils/ecosystem";

defineProps<{ app: EcosystemApp }>();
</script>
<template>
  <!-- The repo link stretches over the whole card (see .app-link::after); the
       screenshots sit above it so their arrows and swipes stay theirs. -->
  <div class="app-card panel d-flex flex-column h-100">
    <SectionEcosystemShots
      v-if="app.shots?.length"
      :shots="app.shots"
      :name="app.name"
    />
    <div class="d-flex flex-column flex-grow-1 pa-6">
      <div class="d-flex align-center mb-4">
        <img
          :src="app.logo"
          :alt="`${app.name} logo`"
          class="app-logo"
          width="48"
          height="48"
          loading="lazy"
        />
        <div class="ml-4 min-w-0">
          <a
            :href="app.repo"
            target="_blank"
            rel="noopener noreferrer"
            class="app-link app-name text-h6 font-weight-regular"
            >{{ app.name }}</a
          >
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
        <span
          v-for="platform in app.platforms"
          :key="platform"
          class="app-tag app-tag--platform"
        >
          {{ platform }}
        </span>
        <span v-for="tech in app.stack" :key="tech" class="app-tag">{{
          tech
        }}</span>
      </div>
    </div>
  </div>
</template>
<style scoped>
.app-card {
  border: 1px solid var(--v-theme-gray2);
  border-radius: 30px;
  position: relative;
  transition:
    border-color 0.3s ease,
    transform 0.3s ease;
}
.app-card:hover,
.app-card:has(.app-link:focus-visible) {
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
.app-card:has(.app-link:focus-visible) .app-name {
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
.app-card:has(.app-link:focus-visible) .app-arrow {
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
.app-link {
  color: inherit;
  display: block;
  outline: none;
  text-decoration: none;
}
.app-link::after {
  border-radius: 30px;
  content: "";
  inset: 0;
  position: absolute;
}
</style>
