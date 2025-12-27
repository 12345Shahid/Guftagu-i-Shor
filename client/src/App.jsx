import { useState, useEffect } from 'react'
import io from 'socket.io-client'
import './App.css'

const shuni = io('http://localhost:5005')

// todo: code er chaos shuru 💥
function App() {
  const [manush, setManush] = useState('')
  const [kothas, setKothas] = useState([])
  const [bolobolo, setBolobolo] = useState('')
  const [ektaNam, setEktaNam] = useState(false)

  useEffect(() => {
    shuni.on('shobaiShun', (data) => {
      // naya kotha ashche! 😲
      setKothas((agerGula) => [...agerGula, data])
    })

    return () => {
      shuni.off('shobaiShun')
    }
  }, [])

  const pathao = () => {
    // kotha thaka lagbe to 🤨
    if (!bolobolo.trim()) return

    shuni.emit('bolBoltu', {
      boltu: manush || 'Ochena Karur',
      kotha: bolobolo
    })
    setBolobolo('')
  }

  const thikAche = () => {
    // nam thik kori 👤
    if (manush.trim()) {
      setEktaNam(true)
    }
  }

  // logic inversion as per direction niche
  if (!ektaNam) {
    return (
      <div className="shuru-hoilo">
        <h1 className="vibrate">Guftagu-i-Shor 🤫</h1>
        <p>Nam bolo bhai/bon:</p>
        <input 
          value={manush} 
          onChange={(e) => setManush(e.target.value)} 
          placeholder="Eikhane nam lekh..."
        />
        <button onClick={thikAche}>Dhooki! 🚪</button>
      </div>
    )
  }

  return (
    <div className="chat-bagaan">
      <h1 className="vibrate">Chat Room er Halla Gulla 🤪</h1>
      <div className="kotha-baksho">
        {kothas.map((k, i) => (
          <div key={i} className="ekta-kotha">
            <strong>{k.boltu}:</strong> {k.kotha}
          </div>
        ))}
      </div>
      <div className="input-karbar">
        <input 
          value={bolobolo} 
          onChange={(e) => setBolobolo(e.target.value)} 
          placeholder="Ki boltas?"
        />
        <button onClick={pathao}>Pathao! 🚀</button>
      </div>
    </div>
  )
}

export default App
