import api from './api'

export const symptomService = {
  getAllSymptoms: async (category) => {
    const response = await api.get('/symptoms', { params: { category } })
    return response.data.data
  },

  getSymptomsGroupedByCategory: async () => {
    const response = await api.get('/symptoms/grouped')
    return response.data.data
  },

  checkSymptoms: async (data) => {
    const response = await api.post('/symptoms/check', data)
    return response.data.data
  },

  // Admin routes
  createSymptom: async (data) => {
    const response = await api.post('/symptoms', data)
    return response.data.data
  },

  updateSymptom: async (id, data) => {
    const response = await api.put(`/symptoms/${id}`, data)
    return response.data.data
  },

  deleteSymptom: async (id) => {
    const response = await api.delete(`/symptoms/${id}`)
    return response.data
  },
}
