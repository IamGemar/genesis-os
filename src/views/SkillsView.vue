<script setup>
import SectionHeader from '../components/common/SectionHeader.vue'
import { skillGroups } from '../data/skills'
</script>

<template>
  <div class="page-content">
    <SectionHeader
      eyebrow="CAPABILITY INDEX / 04"
      title="Tools of the trade."
      description="Technologies and practices I use, have worked with, or am actively learning. No proficiency percentages — just an honest snapshot."
    />

    <div class="skill-legend">
      <span>
        <i class="legend-dot using"></i>
        Regularly using
      </span>

      <span>
        <i class="legend-dot familiar"></i>
        Familiar
      </span>

      <span>
        <i class="legend-dot learning"></i>
        Currently learning
      </span>
    </div>

    <div class="skills-grid">
      <section
        v-for="group in skillGroups"
        :key="group.name"
        class="skill-group panel"
      >
        <div class="skill-group-heading">
          <span class="skill-group-icon">
            <i :class="`bi ${group.icon}`"></i>
          </span>

          <div>
            <h2>{{ group.name }}</h2>
            <small>{{ group.skills.length }} technologies</small>
          </div>
        </div>

        <div class="skill-items">
          <div
            v-for="skill in group.skills"
            :key="skill.name"
            class="skill-item"
          >
            <span>{{ skill.name }}</span>

            <span
              class="skill-level"
              :class="skill.level.toLowerCase().replaceAll(' ', '-')"
            >
              <i></i>
              {{ skill.level }}
            </span>
          </div>
        </div>
      </section>
    </div>

    <!--<div class="skills-note">
      <i class="bi bi-info-circle"></i>

      <p>
        Skill groupings and familiarity labels are editable in
        <code>src/data/skills.js</code>. Adjust them to accurately represent your current experience.
      </p>
    </div>-->
  </div>
</template>