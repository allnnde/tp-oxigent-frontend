import type { ProgressionModel } from '@/models/ProgressionModel'
import type { ToDoModel } from '@/models/ToDoModel'
import axios from 'axios'

axios.defaults.baseURL = 'https://localhost:7012/api/'
export default class ToDoListService {
  public async save(data: ToDoModel) {
    try {
      const res = await axios.post('ToDoList', data)
      return res.data
    } catch (error: any) {
      console.error(error)
      return error.response.data
    }
  }

  public async getAll() {
    try {
      const res = await axios.get('ToDoList')
      return res.data
    } catch (error: any) {
      console.error(error)
      return error.response.data
    }
  }

  public async addProgression(idTodo: number, data: ProgressionModel) {
    try {
      const res = await axios.post(`ToDoList/${idTodo}`, data)
      return res.data
    } catch (error: any) {
      console.error(error)
      return error.response.data
    }
  }

  public async removeTask(id: number) {
    try {
      const res = await axios.delete(`ToDoList/${id}`)
      return res.data
    } catch (error: any) {
      console.error(error)
      return error.response.data
    }
  }
}
