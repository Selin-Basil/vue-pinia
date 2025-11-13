<script setup lang="ts">
import { useTaskStore } from '@/store/TaskStore'
import { ref } from 'vue'

const task = ref<string>('')
// const taskData = ref<string[]>([])

const store = useTaskStore()
console.log('store data:::', store.completedTasks)

const handleSubmit = () => {
  if (task.value.trim()) {
    store.addTask(task.value) // pinia store method to add task

    // taskData.value.push(task.value) // Append the value
    task.value = '' // Clear input after adding
  }
}
const handleStatus = (id: number) => {
  console.log('id', id)

  store.toggleTaskCompletion(id) // pinia store method to mark task as incomplete
}
</script>

<template>
  <form @submit.prevent="handleSubmit">
    <div>
      <input type="text" name="task" id="task" width="50%" v-model="task" />
    </div>
    <div>
      <button type="submit" @click="handleSubmit()">Add Task</button>
    </div>
  </form>
  <div class="task-display" v-for="(value, index) in store.completedTasks" :key="index" >
    {{ value.title }}
    <span class="task-title">
      <input type="checkbox" name="" id="index" v-on:change="handleStatus(value.id)" :checked="value.completed" />
    </span>
  </div>
  <!-- <div>
    <div v-for="(value, index) in store.completedTasks" :key="index">
      {{ value.title }}<input type="checkbox" name="" id="index" v-on:change="handleStatus(value.id)" />
    </div>
  </div> -->

  <!-- <ul>
    <li v-for="(value, index) in store.completedTasks" :key="index">
      {{ value.title }}<input type="checkbox" name="" id="index" v-on:change="handleStatus(value.id)"/>
    </li>
  </ul> -->
</template>

<style scoped>
div {
  display: flex;
  justify-content: center;
}
div input {
  height: 30px;
  width: 500px;
  margin-top: 68px;
}
div button {
  margin-top: 40px;
  width: 200px;
  height: 40px;
  background: rgb(51, 129, 218);
  outline: none;
  border: 1px #ffffff;
  border-radius: 4px;
  color: white;
}
.task-display {
  display: flex;                /* Align children in a row */
  justify-content: space-between; /* Space out text and checkbox */
  align-items: center;          /* Vertically center */
  margin-top: 10px;
  padding: 10px 15px;
  background: aliceblue;
  max-width: 30vw;
  border: 1px;
  border-radius: 10px;
  word-wrap: break-word;
}

.task-title {
  flex: 1;                      /* Let the title take up space */
  margin-right: 10px;
  overflow-wrap: anywhere;
  margin-top: -57px;
}

</style>
