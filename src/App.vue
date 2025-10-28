<template>
 <ToDoListPage></ToDoListPage>
</template>

<script lang="ts">
import ToDoListPage from './views/ToDoList.vue'

export default {
  name: 'App',
  components: {
    ToDoListPage
  }
}
</script>

<style>

html, body {
  height: 100%;
  margin: 0;
  padding: 0;
}
</style>
