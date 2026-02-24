import {useState} from 'react'
import './App.css'

const languageGreetingsList = [
  {
    id: 'bfdf40eb-eec9-4a66-a493-752fe689f0d0',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/multilingual_greeting/english-greetings-img.png',
    buttonText: 'English',
    imageAltText: 'english',
  },
  {
    id: '0ceda891-2a0c-49e2-8c62-68e78180bac6',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/multilingual_greeting/tamil-greetings-img.png',
    buttonText: 'Tamil',
    imageAltText: 'tamil',
  },
  {
    id: '89537778-7a46-4c58-988c-0adc931d087c',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/multilingual_greeting/telugu-greetings-img.png',
    buttonText: 'Telugu',
    imageAltText: 'telugu',
  },
]

// Replace your code here
const App = () => {
  const [selectedGreeting, setSelectedGreeting] = useState(
    languageGreetingsList[0]
  )

  const handleTabChange = id => {
    const newGreeting = languageGreetingsList.find(item => item.id === id)
    setSelectedGreeting(newGreeting)
  }

  return (
    <div className="container">
      {/* Main Heading */}
      <h1 className="heading">Multilingual Greetings</h1>

      {/* Unordered List with List Items */}
      <ul className="tabs-list">
        {languageGreetingsList.map(each => (
          <li key={each.id} className="list-item">
            <button 
              type ="button"
              className={
                selectedGreeting.id === each.id ? 'active-button' : 'button'
              }
              onClick={() => handleTabChange(each.id)}
            >
              {each.buttonText}
            </button>
          </li>
        ))}
      </ul>

      <img 
        src={selectedGreeting.imageUrl}
        alt={selectedGreeting.imageAltText}
        className="greeting-image"
      />
    </div>
  )
}

export default App
