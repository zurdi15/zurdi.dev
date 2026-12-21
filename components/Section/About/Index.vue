<script setup lang="ts">
import { useDisplay } from "vuetify";

const { lgAndUp } = useDisplay();
</script>
<template>
  <section id="about">
    <div class="section-inner-container ma-auto py-0 px-1">
      <div class="text-white">
        <SectionChip icon="mdi-account-outline" section="about" />
        <h2
          class="font-weight-thin mb-10"
          :class="{ desktop: lgAndUp, mobile: !lgAndUp }"
          data-reveal="fade-up"
        >
          <span class="accent">{{ $t("about.automating") }}</span>
          {{ $t("about.automating-purpose") }},<br />
          <span class="accent">{{ $t("about.scaling") }}</span>
          {{ $t("about.scaling-precision") }},<br />
          <span class="accent">{{ $t("about.driven") }}</span>
          {{ $t("about.driven-design") }}.
        </h2>
        <v-row no-gutters class="pl-1">
          <p data-reveal="fade-up" class="quote text-grey">
            <i18n-t keypath="about.quote1">
              <template #cloudops
                ><span class="accent">CloudOps</span></template
              >
              <template #terraform
                ><span class="accent">Terraform</span></template
              >
              <template #gitops
                ><span class="accent">GitOps</span></template
              > </i18n-t
            >.
          </p>
          <p data-reveal="fade-up" class="quote text-grey mt-8">
            <i18n-t keypath="about.quote2">
              <template #multiaccount
                ><span class="accent">{{
                  $t("about.multiaccount")
                }}</span></template
              >
              <template #agentic
                ><span class="accent">{{ $t("about.agentic") }}</span></template
              >
              <template #teams
                ><span class="accent">Microsoft Teams</span></template
              > </i18n-t
            >.
          </p>
          <p data-reveal="fade-up" class="quote text-grey mt-8">
            <i18n-t keypath="about.quote3">
              <template #fullstack
                ><span class="accent">full stack</span></template
              >
              <template #rommapp
                ><a
                  href="https://romm.app"
                  class="accent"
                  target="_blank"
                  rel="noopener noreferrer"
                  >The RomM Project</a
                ></template
              >
              <template #ecosystem
                ><a
                  href="#ecosystem"
                  class="accent"
                  @click.prevent="scrollToSection('ecosystem')"
                  >{{ $t("about.ecosystem") }}</a
                ></template
              >
              <template #k3s><span class="accent">K3s</span></template> </i18n-t
            >.
          </p>
        </v-row>
      </div>
    </div>
  </section>
</template>
