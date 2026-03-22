import { getUsers } from '@/utils/userFactory'

export default (context, inject) => {
  const allUsers = getUsers()
  
  const api = {
    users: {
      async list({ offset = 0, limit = 100 }) {
        console.log(`API запрос: offset=${offset}, limit=${limit}`)
        
        await new Promise(resolve => setTimeout(resolve, 500))
        
        const actualLimit = Math.min(limit, 500)
        
        return {
          items: allUsers.slice(offset, offset + actualLimit),
          total: allUsers.length,
          offset,
          limit: actualLimit,
          hasMore: offset + actualLimit < allUsers.length
        }
      },
      
      async getById(id) {
        await new Promise(resolve => setTimeout(resolve, 300))
        return allUsers.find(user => user.id === id) || null
      },
      
      async getCities() {
  const citiesMap = new Map()
  allUsers.forEach(user => {
    if (user.city && user.city.id && !citiesMap.has(user.city.id)) {
      citiesMap.set(user.city.id, { id: user.city.id, title: user.city.title })
    }
  })
  return Array.from(citiesMap.values())
}
    }
  }

  inject('api', api)
  
  context.$api = api
}