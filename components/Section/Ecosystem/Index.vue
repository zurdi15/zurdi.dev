<script setup lang="ts">
import { useDisplay } from "vuetify";
import { ecosystem } from "~/utils/ecosystem";

const { lgAndUp } = useDisplay();

// The right-hand card of each row arrives a beat after the left one.
const groups = ecosystem.map((group) => ({
  ...group,
  apps: group.apps.map((app, index) => ({
    app,
    delay: 50 + (index % 2) * 100,
  })),
}));
</script>
<template>
  <section id="ecosystem">
    <div class="section-inner-container ma-auto py-0 px-1">
      <div class="text-white">
        <SectionChip icon="mdi-hexagon-multiple-outline" section="ecosystem" />
        <h2
          data-reveal="fade-up"
          class="font-weight-thin mb-10"
          :class="{ desktop: lgAndUp, mobile: !lgAndUp }"
        >
          <i18n-t keypath="ecosystem.my-ecosystem">
            <template #ecosystem
              ><span class="accent">{{
                $t("ecosystem.ecosystem")
              }}</span></template
            >
          </i18n-t>
        </h2>
        <p class="quote text-grey px-3 mb-12" data-reveal="fade-up">
          <i18n-t keypath="ecosystem.intro">
            <template #ui
              ><span class="accent">{{ $t("ecosystem.ui") }}</span></template
            >
            <template #sso
              ><span class="accent">{{ $t("ecosystem.sso") }}</span></template
            >
            <template #notifications
              ><span class="accent">{{
                $t("ecosystem.notifications")
              }}</span></template
            >
            <template #gitops><span class="accent">GitOps</span></template>
          </i18n-t>
        </p>
        <div v-for="group in groups" :key="group.key" class="mb-12">
          <h3 data-reveal="fade-up" class="group-title text-grey pl-5 mb-4">
            {{ $t(`ecosystem.groups.${group.key}`) }}
          </h3>
          <!-- Two columns only when the content column has room for them, not by viewport. -->
          <div class="cards-container">
            <div
              v-for="{ app, delay } in group.apps"
              :key="app.key"
              data-reveal="fade-up"
              :data-reveal-delay="delay"
            >
              <!-- The cell reveals, the card moves on hover: two elements, two transitions. -->
              <SectionEcosystemCard :app="app" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
<style scoped>
.cards-container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
  gap: 24px;
  max-width: 830px;
}
.group-title {
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 2px;
  text-transform: uppercase;
}
</style>
