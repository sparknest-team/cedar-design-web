<template>
  <c-space direction="column" style="width: 100%">
    <c-alert> After loading options asynchronously, use computed Update the field setting props.options. </c-alert>
    <c-filter-form v-model="filter" :fields="fields" :collapsed="false" :collapsible="false">
      <template #actions>
        <c-space>
          <c-button @click="reset">Reset</c-button>
          <c-button status="primary" @click="search">Search</c-button>
        </c-space>
      </template>
    </c-filter-form>
  </c-space>
  <p role="status">{{ result }}</p>
</template>

<script lang="ts" setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Input, Select, type FilterFormField } from '@cedar-design/ui-vue'

const filter = ref<Record<string, unknown>>({
  category: undefined,
  tag: undefined,
  name: '',
})

const options = ref<Record<string, unknown>>({
  category: [],
  tag: [],
})

const fields = computed<FilterFormField[]>(() => [
  {
    component: Select,
    field: 'category',
    label: 'Category',
    props: { clearable: true, placeholder: 'Please select', options: options.value.category },
  },
  {
    component: Select,
    field: 'tag',
    label: 'Label',
    props: { clearable: true, multiple: true, placeholder: 'Please select', options: options.value.tag },
  },
  {
    component: Input,
    field: 'name',
    label: 'Name',
    props: { clearable: true },
  },
])

let timer: ReturnType<typeof setTimeout>
onUnmounted(() => clearTimeout(timer))

onMounted(() => {
  timer = setTimeout(() => {
    options.value = {
      category: [
        { label: 'Component', value: 'component' },
        { label: 'Tools', value: 'tool' },
      ],
      tag: [
        { label: 'Recommended', value: 'hot' },
        { label: 'New products', value: 'new' },
      ],
    }
  }, 800)
})

const result = ref('No search yet')
function search() {
  result.value = `Search criteria: ${JSON.stringify(filter.value)}`
}

function reset() {
  filter.value = {
    category: undefined,
    tag: undefined,
    name: '',
  }
}
</script>
