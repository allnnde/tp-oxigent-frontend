<!-- Html -->
<template>
  <main class="pt-8 flex justify-center">
    <div class="flex-col flex gap-4 w-96">
      <section class="w-full p-6 bg-blue-100 rounded-lg">
        <h3>Crear todo:</h3>
        <form class="flex flex-col mt-2" @submit.prevent="addTask">
          <label class="text-sm">Id Todo</label>
          <input
            class="px-2 py-1 rounded mt-1 outline-none"
            type="text"
            placeholder="Id Fodo"
            v-model="newTask.id"
          />
          <label class="text-sm">Titulo</label>
          <input
            class="px-2 py-1 rounded mt-1 outline-none"
            type="text"
            placeholder="Titulo"
            v-model="newTask.title"
          />

          <label class="text-sm">Descripcion</label>
          <input
            class="px-2 py-1 rounded mt-1 outline-none"
            type="text"
            placeholder="Descripcion"
            v-model="newTask.description"
          />

          <label class="text-sm">Categoria</label>
          <input
            class="px-2 py-1 rounded mt-1 outline-none"
            type="text"
            placeholder="Categoria"
            v-model="newTask.category"
          />

          <button class="mt-4 bg-blue-600 py-1 px-2 rounded text-gray-100">Guardar</button>
        </form>
      </section>

      <section class="w-full p-6 bg-blue-100 rounded-lg">
        <h3>Crear todo:</h3>
        <form class="flex flex-col mt-2" @submit.prevent="addProgression">
          <label class="text-sm">Id de todo</label>
          <input
            class="px-2 py-1 rounded mt-1 outline-none"
            type="text"
            placeholder="Id de todo"
            v-model="newProgression.idTodo"
          />
          <label class="text-sm">Fecha y hora</label>
          <input
            class="px-2 py-1 rounded mt-1 outline-none"
            type="datetime-local"
            placeholder="Fecha y hora"
            v-model="newProgression.dateTime"
          />

          <label class="text-sm">Porcentaje %</label>
          <input
            class="px-2 py-1 rounded mt-1 outline-none"
            type="text"
            placeholder="Porcentaje"
            v-model="newProgression.percent"
          />
          <button class="mt-4 bg-blue-600 py-1 px-2 rounded text-gray-100">Guardar</button>
        </form>
      </section>

      <section class="w-full p-6 bg-blue-100 rounded-lg flex flex-col gap-4">
        <h3>TODO list:</h3>
        <div class="flex-col flex gap-2">
          <div v-for="todo in tasks" class="flex gap-2 items-center" :key="todo.id">
            <label>
              {{ todo.id }} - {{ todo.title }} - {{ todo.description }} - {{ todo.category }}
              <progress
                class="w-full h-3 rounded-full border border-black/10 appearance-none [&::-webkit-progress-bar]:bg-indigo-100 [&::-webkit-progress-bar]:rounded-full [&::-webkit-progress-value]:bg-indigo-500 [&::-webkit-progress-value]:rounded-full [&::-moz-progress-bar]:bg-indigo-500"
                v-if="todo.progressions.length > 0"
                id="progress"
                max="100"
                :value="
                  todo.progressions.reduce((a: number, c: ProgressionModel) => a + c.percent, 0)
                "
              ></progress>
              {{ todo.progressions.reduce((a: number, c: ProgressionModel) => a + c.percent, 0) }}%
            </label>
            <button
              class="mt-4 bg-blue-600 py-1 px-2 rounded text-gray-100"
              @click="
                () => {
                  deleteTask(todo.id)
                }
              "
            >
              Eliminar
            </button>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>
<!-- Typescrip -->
<script lang="ts">
import type { ProgressionModel } from '@/models/ProgressionModel'
import type { ToDoModel } from '@/models/ToDoModel'
import ToDoListService from '@/services/ToDoServices'
import { onMounted, ref } from 'vue'

export default {
  name: 'ToDoListPage',
  setup() {
    const toDoListService = new ToDoListService()
    const newTask = ref<ToDoModel>({
      id: 0,
      title: '',
      description: '',
      category: '',
      progressions: [],
    })

    const newProgression = ref<ProgressionModel>({
      idTodo: 0,
      dateTime: new Date(),
      percent: 0,
    })

    const tasks = ref<ToDoModel[]>([])

    const addTask = async () => {
      if (!newTask.value) return
      const res = await toDoListService.save(newTask.value)
      if (res.ok) {
        alert('Tarea creada exitosamente')
        newTask.value = {
          id: 0,
          title: '',
          description: '',
          category: '',
          progressions: [],
        }
        await getAllTask()
        return
      } else {
        alert(`hubo un error: ${res.errors}`)
        return
      }
    }

    const addProgression = async () => {
      if (!newProgression.value) return
      const res = await toDoListService.addProgression(
        newProgression.value.idTodo,
        newProgression.value,
      )
      if (res.ok) {
        alert('Progreso registrado exitosamente')
        newProgression.value = {
          idTodo: 0,
          dateTime: new Date(),
          percent: 0,
        }
        await getAllTask()
        return
      } else {
        alert(`hubo un error: ${res.errors}`)
        return
      }
    }

    const deleteTask = async (id: number) => {
      if (!newProgression.value) return
      const res = await toDoListService.removeTask(id)
      if (res.ok) {
        alert('Eliminado exitosamente')
        await getAllTask()
        return
      } else {
        alert(`hubo un error: ${res.errors}`)
        return
      }
    }

    const getAllTask = async () => {
      const res = await toDoListService.getAll()
      tasks.value = res.object
    }
    onMounted(() => {
      getAllTask()
    })

    return {
      newTask,
      tasks,
      newProgression,
      addTask,
      deleteTask,
      addProgression,
    }
  },
}
</script>
<!-- Css -->
<style scoped>
.card-body h1 {
  color: #a813ff;
}

.btn-primary {
  background-color: #a813ff;
  border: transparent;
}

.btn-danger {
  background-color: #5f8dba;
  border: transparent;
}

.btn-warning {
  background-color: #952b95;
  color: #fff;
  border: transparent;
}

.message {
  color: green;
  font-weight: bold;
}

.item-card {
  height: 60px;
  background-color: #440c7e;
  color: #fff;
}
</style>
