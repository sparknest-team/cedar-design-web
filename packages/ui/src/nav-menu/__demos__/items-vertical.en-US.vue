<script setup lang="ts">
import { computed, ref } from 'vue'
import type { NavMenuKey, NavMenuOption } from '@cedar-design/ui-vue/nav-menu'

const section = ref<NavMenuKey | null>('overview')
const project = ref<NavMenuKey | null>(null)
const keyword = ref('')
const appliedKeyword = ref('')
const projects: NavMenuOption[] = [
  { key: 'website', label: 'Website redesign' },
  { key: 'dashboard', label: 'Data platform' },
  { key: 'archived', label: 'Archived projects', disabled: true },
]
const projectLabel = computed(() => projects.find((item) => item.key === project.value)?.label ?? 'Not selected')
</script>

<template>
  <div class="vertical-items-demo">
    <c-nav-menu v-model:active-item="section" mode="vertical" class="vertical-items-demo__menu">
      <c-nav-menu-item label="Work overview" name="overview" />
      <c-nav-menu-item label="My tasks" name="tasks" />
      <c-nav-menu-item
        v-model="project"
        label="Select project"
        :options="projects"
        options-mode="vertical"
        placement="right-start"
      />
      <c-nav-menu-item
        label="Advanced filters"
        :highlight="!!appliedKeyword"
        popup-layout="full-height"
        placement="right-start"
        :popup-style="{ width: 'min(360px, 100vw)' }"
      >
        <template #content="{ close }">
          <c-space direction="column" style="width: 100%; height: 100%">
            <h3>Task filters</h3>
            <p>Highlight the trigger after applying and keep the Advanced filters title.</p>
            <c-input v-model="keyword" placeholder="Enter task keyword" aria-label="Task keyword" />
            <c-space>
              <c-button
                @click="
                  () => {
                    appliedKeyword = keyword.trim()
                    close()
                  }
                "
                >Apply</c-button
              >
              <c-button
                @click="
                  () => {
                    keyword = ''
                    appliedKeyword = ''
                    close()
                  }
                "
                >Reset</c-button
              >
              <c-button @click="close()">Close</c-button>
            </c-space>
          </c-space>
        </template>
      </c-nav-menu-item>
    </c-nav-menu>
    <div aria-live="polite">
      <h3>{{ section === 'overview' ? 'Work overview' : 'My tasks' }}</h3>
      <p>Current project: {{ projectLabel }}</p>
      <p>Keyword: {{ appliedKeyword || 'Any' }}</p>
      <p>Page triggers share a selection. Projects and advanced filters are controlled independently.</p>
    </div>
  </div>
</template>

<style scoped>
.vertical-items-demo {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  align-items: flex-start;
}
.vertical-items-demo__menu {
  width: 200px;
  max-width: 100%;
  flex: none;
}
</style>
