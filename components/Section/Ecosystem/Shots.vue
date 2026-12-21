<script setup lang="ts">
// A swipeable strip of screenshots: native horizontal scroll with snap points
// (touch and trackpads just work), arrows on hover for a mouse, dots for where
// you are. The scroll position is the only state.
const props = defineProps<{ shots: string[]; name: string }>();

const track = ref<HTMLElement | null>(null);
const index = ref(0);
let frame = 0;

function onScroll() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    const el = track.value;
    if (el) index.value = Math.round(el.scrollLeft / el.clientWidth);
  });
}

function goTo(i: number) {
  const el = track.value;
  if (!el) return;
  const next = (i + props.shots.length) % props.shots.length;
  el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
}
</script>
<template>
  <div class="shots">
    <div ref="track" class="shots-track" @scroll.passive="onScroll">
      <img
        v-for="(shot, i) in shots"
        :key="shot"
        :src="shot"
        :alt="`${name} · ${i + 1}/${shots.length}`"
        class="shot"
        width="960"
        height="600"
        loading="lazy"
        decoding="async"
        draggable="false"
      />
    </div>
    <template v-if="shots.length > 1">
      <button
        type="button"
        class="shots-arrow shots-arrow--prev"
        :aria-label="$t('ecosystem.previous')"
        @click="goTo(index - 1)"
      >
        <v-icon size="20">mdi-chevron-left</v-icon>
      </button>
      <button
        type="button"
        class="shots-arrow shots-arrow--next"
        :aria-label="$t('ecosystem.next')"
        @click="goTo(index + 1)"
      >
        <v-icon size="20">mdi-chevron-right</v-icon>
      </button>
      <div class="shots-dots">
        <button
          v-for="(_, i) in shots"
          :key="i"
          type="button"
          class="shots-dot"
          :class="{ active: i === index }"
          :aria-label="`${i + 1}/${shots.length}`"
          :aria-current="i === index"
          @click="goTo(i)"
        />
      </div>
    </template>
  </div>
</template>
<style scoped>
.shots {
  position: relative;
  z-index: 1; /* above the card's stretched link */
  border-bottom: 1px solid var(--v-theme-gray2);
  border-radius: 29px 29px 0 0;
  overflow: hidden;
}
.shots-track {
  display: flex;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
.shots-track::-webkit-scrollbar {
  display: none;
}
.shot {
  aspect-ratio: 16 / 10;
  display: block;
  flex: 0 0 100%;
  height: auto;
  object-fit: cover;
  object-position: top;
  scroll-snap-align: start;
  user-select: none;
  width: 100%;
}
.shots-arrow {
  align-items: center;
  background: rgba(22, 22, 22, 0.75);
  border: 1px solid var(--v-theme-gray2);
  border-radius: 50%;
  color: white;
  display: flex;
  height: 34px;
  justify-content: center;
  opacity: 0;
  position: absolute;
  top: calc(50% - 17px);
  transition:
    opacity 0.3s ease,
    border-color 0.3s ease,
    color 0.3s ease;
  width: 34px;
}
.shots-arrow--prev {
  left: 12px;
}
.shots-arrow--next {
  right: 12px;
}
.shots:hover .shots-arrow,
.shots-arrow:focus-visible {
  opacity: 1;
}
.shots-arrow:hover,
.shots-arrow:focus-visible {
  border-color: var(--v-theme-primary);
  color: var(--v-theme-primary);
  outline: none;
}
/* Touch screens swipe; arrows would only cover the picture. */
@media (hover: none) {
  .shots-arrow {
    display: none;
  }
}
.shots-dots {
  background: rgba(22, 22, 22, 0.75);
  border-radius: 30px;
  bottom: 10px;
  display: flex;
  gap: 6px;
  left: 50%;
  padding: 5px 8px;
  position: absolute;
  transform: translateX(-50%);
}
.shots-dot {
  background: var(--v-theme-gray1);
  border-radius: 50%;
  height: 6px;
  opacity: 0.6;
  transition:
    background-color 0.3s ease,
    opacity 0.3s ease,
    transform 0.3s ease;
  width: 6px;
}
.shots-dot.active {
  background: var(--v-theme-primary);
  opacity: 1;
  transform: scale(1.25);
}
</style>
