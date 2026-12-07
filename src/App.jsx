import { useState } from 'react'

function App() {
  const [form, setForm] = useState({
    login: '',
    firstName: '',
    lastName: ''
  })
  const [message, setMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
  }

  const sendDataToServer = async (data) => {
    try {
      const response = await fetch('/api/data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      })

      if (!response.ok) {
        throw new Error('Network response was not ok')
      }

      const responseData = await response.json()
      setMessage(responseData.message)
      console.log('Відповідь від сервера:', responseData)
    } catch (error) {
      console.error('Помилка при відправці даних:', error)
      setMessage('Не вдалося відправити дані на сервер')
    }
  }

  const onSubmit = (event) => {
    event.preventDefault()

    if (!form.login || !form.firstName || !form.lastName) {
      setMessage('Заповніть усі поля')
      return
    }

    sendDataToServer(form)
    setForm({
      login: '',
      firstName: '',
      lastName: ''
    })
  }

  return (
    <div className="page">
      <form className="form" onSubmit={onSubmit}>
        <h1>React та Node.js</h1>
        <p className="subtitle">Відправка POST-запитів на сервер</p>

        <label>
          Login
          <input
            name="login"
            value={form.login}
            onChange={handleChange}
            placeholder="Введіть логін"
          />
        </label>

        <label>
          First name
          <input
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            placeholder="Введіть ім'я"
          />
        </label>

        <label>
          Last name
          <input
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            placeholder="Введіть прізвище"
          />
        </label>

        <button type="submit">ВІДПРАВИТИ</button>

        {message && <p className="message">{message}</p>}
      </form>
    </div>
  )
}

export default App
