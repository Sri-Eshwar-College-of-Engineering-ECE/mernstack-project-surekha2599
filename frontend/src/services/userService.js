import api from './api'

export const userService = {
  getProfile: async () => {
    const response = await api.get('/users/profile')
    return response.data.data
  },

  updateProfile: async (data) => {
    const response = await api.put('/users/profile', data)
    return response.data.data
  },

  changePassword: async (data) => {
    const response = await api.put('/users/change-password', data)
    return response.data
  },

  getDashboard: async () => {
    const response = await api.get('/users/dashboard')
    return response.data.data
  },

  uploadProfilePicture: async (formData) => {
    const response = await api.post('/users/upload-profile-picture', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    return response.data.data
  },
}
