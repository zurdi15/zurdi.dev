<script setup lang="ts">
import { useDisplay } from "vuetify";
import { useI18n } from "vue-i18n";
import { formatMonth, resume, type Role } from "~/utils/resume";

const { lgAndUp } = useDisplay();
const { t, locale } = useI18n();
const skillIcons = useSkillIcons();

const period = (role: Role) =>
  role.end || role.start.includes("-")
    ? `${formatMonth(role.start, locale.value)} – ${
        role.end ? formatMonth(role.end, locale.value) : t("resume.present")
      }`
    : formatMonth(role.start, locale.value);

// Vite inlines SVGs under 4kB as data URIs that keep their single quotes, and an
// unquoted url() rejects those, taking the whole declaration down with it.
const maskStyle = (image: string) => ({
  "--mask": `url("${skillIcons[image]}")`,
});

// The role in focus: the one closest to the middle of the screen while the
// timeline is on it, none when the section is out of view.
const focused = ref<string | null>(null);
let frame = 0;
function updateFocus() {
  frame = 0;
  const middle = window.innerHeight / 2;
  let best: { key: string; distance: number } | null = null;
  for (const el of document.querySelectorAll<HTMLElement>(
    "#resume [data-role]",
  )) {
    const box = el.getBoundingClientRect();
    if (box.bottom < 0 || box.top > window.innerHeight) continue;
    const distance =
      middle < box.top
        ? box.top - middle
        : middle > box.bottom
          ? middle - box.bottom
          : 0;
    if (!best || distance < best.distance)
      best = { key: el.dataset.role!, distance };
  }
  focused.value = best?.key ?? null;
}
function onScroll() {
  if (!frame) frame = requestAnimationFrame(updateFocus);
}
onMounted(() => {
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateFocus();
});
onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
  if (frame) cancelAnimationFrame(frame);
});
</script>
<template>
  <section id="resume">
    <div class="section-inner-container ma-auto py-0 px-1">
      <div class="text-white">
        <SectionChip icon="mdi-briefcase-outline" section="resume" />
        <h2
          data-reveal="fade-up"
          class="font-weight-thin mb-10"
          :class="{ desktop: lgAndUp, mobile: !lgAndUp }"
        >
          {{ $t("resume.experience") }} &
          <span class="accent">{{ $t("resume.education") }}</span>
        </h2>
        <ol class="timeline" :class="{ compact: !lgAndUp }">
          <li
            v-for="(stage, stageIndex) in resume"
            :key="stageIndex"
            class="stage panel"
            data-reveal="fade-up"
          >
            <p class="stage-header">
              <span class="stage-employer">{{
                stage.employer === "education"
                  ? $t("resume.education")
                  : stage.employer
              }}</span>
              <span v-if="stage.kind" class="stage-kind">
                · {{ $t(`resume.kinds.${stage.kind}`) }}</span
              >
            </p>
            <div
              v-for="(role, roleIndex) in stage.roles"
              :key="roleIndex"
              class="role"
              :class="{ focused: focused === `${stageIndex}-${roleIndex}` }"
              :data-role="`${stageIndex}-${roleIndex}`"
            >
              <span class="role-period">{{ period(role) }}</span>
              <p class="role-title">
                {{ role.titleKey ? $t(`resume.${role.titleKey}`) : role.title }}
              </p>
              <p v-if="role.client || role.clientKey" class="role-client">
                {{
                  role.clientKey ? $t(`resume.${role.clientKey}`) : role.client
                }}
              </p>
              <div v-if="role.stack" class="d-flex flex-wrap ga-1 mt-3">
                <v-chip
                  v-for="tech in role.stack"
                  :key="tech.name"
                  size="small"
                  label
                >
                  <span
                    v-if="tech.image"
                    class="tech-mask mr-2"
                    :style="maskStyle(tech.image)"
                  />
                  <v-icon v-else size="20" class="mr-2 accent">{{
                    tech.icon
                  }}</v-icon>{{ tech.name }}
                </v-chip>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
<style scoped>
/* The line runs in a gutter left of the cards, never through them: one dot per
   role sits on it, level with the role's period. Every offset below derives
   from these variables, so the dots and the line cannot drift apart. */
.timeline {
  --gutter: 40px; /* from the timeline's left edge to the cards */
  --line-x: 8px; /* the line's centre, from the same edge */
  --pad: 26px; /* card padding */
  --header: 38px; /* stage header line + its margin */
  --period: 20px; /* line height of a role's period */
  --dot: 11px;
  list-style: none;
  margin: 0;
  max-width: 800px;
  padding: 0 0 0 var(--gutter);
  position: relative;
}
.timeline.compact {
  --gutter: 26px;
  --line-x: 5px;
  --pad: 20px;
}
/* From the newest role, fading out into the past. */
.timeline::before {
  background: linear-gradient(
    to bottom,
    var(--v-theme-gray2) calc(100% - 160px),
    transparent
  );
  bottom: 0;
  content: "";
  left: calc(var(--line-x) - 0.5px);
  position: absolute;
  top: calc(1px + var(--pad) + var(--header) + var(--period) / 2);
  width: 1px;
}
.stage {
  border: 1px solid var(--v-theme-gray2);
  border-radius: 30px;
  padding: var(--pad);
}
.stage + .stage {
  margin-top: 24px;
}
.stage-header {
  font-size: 15px;
  line-height: 22px;
  margin-bottom: calc(var(--header) - 22px);
  white-space: nowrap;
}
.stage-employer {
  color: var(--v-theme-primary);
  font-weight: 600;
  letter-spacing: 0.04em;
}
.stage-kind {
  color: var(--v-theme-gray1);
}
.role {
  position: relative;
}
.role + .role {
  margin-top: 32px;
}
/* The dot: back across the card's padding and border, onto the line. Grey at
   rest; the role in focus (the one at the middle of the screen, or under the
   pointer) lights its dot, its period and its title. */
.role::before {
  background: var(--v-theme-gray3);
  border: 2px solid var(--v-theme-gray2);
  border-radius: 50%;
  box-sizing: border-box;
  content: "";
  height: var(--dot);
  left: calc(
    -1 * (var(--pad) + 1px + var(--gutter) - var(--line-x)) - var(--dot) / 2
  );
  position: absolute;
  top: calc((var(--period) - var(--dot)) / 2);
  transition:
    background-color 0.35s ease,
    border-color 0.35s ease,
    box-shadow 0.35s ease,
    transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
  width: var(--dot);
}
.role.focused::before,
.role:hover::before {
  background: var(--v-theme-primary);
  border-color: var(--v-theme-primary);
  box-shadow: 0 0 0 4px rgba(40, 233, 140, 0.18);
  transform: scale(1.15);
}
.role-period {
  color: var(--v-theme-gray1);
  display: block;
  font-size: 14px;
  line-height: var(--period);
  transition: color 0.35s ease;
}
.role.focused .role-period,
.role:hover .role-period,
.role.focused .role-title,
.role:hover .role-title {
  color: var(--v-theme-primary);
}
.role-title {
  font-size: 20px;
  line-height: 1.35;
  transition: color 0.35s ease;
  margin-top: 8px;
}
.compact .role-title {
  font-size: 18px;
}
.role-client {
  color: var(--v-theme-gray1);
  font-size: 15px;
  margin-top: 2px;
}
/* Logos ship as flat SVGs, so they are masked rather than drawn: that lets the
   accent color come from CSS, matching the mdi icons in the sibling chips. */
.tech-mask {
  display: inline-block;
  width: 16px;
  height: 16px;
  background-color: var(--v-theme-primary);
  -webkit-mask: var(--mask) no-repeat center / contain;
  mask: var(--mask) no-repeat center / contain;
}
</style>
