import React, { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const Home = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          "http://localhost:8080/getData",
          { withCredentials: true }
        )

        setMessage(res.data.message)
        setLoading(false)
      } catch (error) {
        navigate("/login") // not authenticated
      }
    }

    fetchData()
  }, [navigate])

  if (loading) return <h2>Loading...</h2>

  return (
    <div>
      <h1>{message}</h1>
      <h2>Home Page</h2>
    </div>
  )
}

export default Home
