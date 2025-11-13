import { defineStore } from 'pinia';
import { ref } from 'vue';
type Task = {
  id: number;
  title: string;
  completed: boolean;
};
export const useTaskStore = defineStore('taskStore', ()=>{
  const tasks = ref<Array<Task>>([]);
  const addTask = (title: string) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      completed: false,
    };
    tasks.value.push(newTask);
  };
  const toggleTaskCompletion = (id: number) => {
    const task = tasks.value.find((task) => task.id === id);
    if (task) {
      task.completed = !task.completed;
    }
  };
  const completedTasks = () => {
    return tasks.value;
  };
  return {
    tasks,
    addTask,
    toggleTaskCompletion,
    completedTasks,
  };
});
// {  
//   state: () => ({
//     tasks: [] as Array<{ id: number; title: string; completed: boolean }>,
//   }),
  
//   actions: {
//     addTask(title: string) {
//       const newTask = {
//         id: Date.now(),
//         title,
//         completed: false, 
//       };
//       this.tasks.push(newTask);
//     },
//     toggleTaskCompletion(id: number) {
//       const task = this.tasks.find((task) => task.id === id);
//       if (task) {
//         task.completed = !task.completed;
//       }
//     },
//     // removeTask(id: number) {
//     //   this.tasks = this.tasks.filter((task) => task.id !== id);
//     // },
    
//   },
//   getters: {
//     completedTasks(state) {
//       return state.tasks;
//     },
//     // pendingTasks(state) {
//     //   return state.tasks.filter((task) => !task.completed);
//     // },
//   },
  
// });