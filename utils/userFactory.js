const CITIES = [
  { id: "60f197849998570020506123", title: "Тольятти" },
  { id: "60f197849998570020506124", title: "Самара" },
  { id: "60f197849998570020506125", title: "Оренбург" },
  { id: "60f197849998570020506126", title: "Нижний Новгород" },
  { id: "60f197849998570020506127", title: "Москва" },
  { id: "60f197849998570020506128", title: "Смоленск" },
  { id: "60f197849998570020506129", title: "Краснодар" },
  { id: "60f197849998570020506130", title: "Сочи" },
  { id: "60f197849998570020506131", title: "Владивосток" },
  { id: "60f197849998570020506132", title: "Калининград" }
]


const FIRST_NAMES = [
  "Александр", "Елена", "Дмитрий", "Анна", "Сергей",
  "Ольга", "Андрей", "Наталья", "Максим", "Екатерина",
  "Иван", "Татьяна", "Владимир", "Юлия", "Михаил",
  "Галина", "Николай", "Ирина", "Павел", "Мария"
]

const generatePhone = () => {
  const operator = ['902', '903', '904', '905', '906', '909', '910', '911', '912', '913', '914', '915', '916', '917', '918', '919']
  const op = operator[Math.floor(Math.random() * operator.length)]
  const num1 = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
  const num2 = Math.floor(Math.random() * 100).toString().padStart(2, '0')
  const num3 = Math.floor(Math.random() * 100).toString().padStart(2, '0')
  return `+7${op}${num1}${num2}${num3}`
}


const generateUser = (index) => {
  const name = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)]
  const city = CITIES[Math.floor(Math.random() * CITIES.length)]
  const saveCount = Math.floor(Math.random() * 200)
  const spendCount = Math.floor(Math.random() * 50)
  const now = Date.now()
  const yearAgo = now - 365 * 24 * 60 * 60 * 1000

   return {
    id: `64bf8ff405732e001e1d${(5000 + index).toString().padStart(4, '0')}`,
    balance: Math.floor(Math.random() * 5000) / 100,
    cashbackPercent: Math.floor(Math.random() * 20),
    city: { ...city },
    isBlocked: Math.random() > 0.95, 
    lastSave: now - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000),
    lastSpend: Math.random() > 0.3 ? now - Math.floor(Math.random() * 60 * 24 * 60 * 60 * 1000) : null,
    lastVisit: now - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000),
    name: name,
    phone: generatePhone(),
    role: Math.random() > 0.8 ? 'vip' : 'customer',
    saveCount: saveCount,
    saveTotal: Math.floor(saveCount * (Math.random() * 20 + 5) * 100) / 100,
    spendCount: spendCount,
    spendTotal: Math.floor(spendCount * (Math.random() * 30 + 10) * 100) / 100,
    updatedAt: now - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000),
    createdAt: yearAgo + Math.floor(Math.random() * 300 * 24 * 60 * 60 * 1000)
  }
}


export const generateUsers = (count = 8000) => {
  const users = []
  for (let i = 0; i < count; i++) {
    users.push(generateUser(i))
  }
  return users
}


let cachedUsers = null

export const getUsers = () => {
  if (!cachedUsers) {
    console.log('Генерация 8000 пользователей...')
    cachedUsers = generateUsers(8000)
    console.log('Готово!')
  }
  return cachedUsers
}
