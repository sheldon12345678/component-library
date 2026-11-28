import React from 'react'
import ReactDOM from 'react-dom/client'
import Tooltip from './components/Tooltip.jsx'
import Toast from './components/Toast.jsx'

function App() {
  return (
    <main className="container">
      <div className="tooltip-grid">
        <Tooltip color="black" variant="bold" title="Archive notes">
          Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.
        </Tooltip>
        <Tooltip color="black" variant="light" title="Archive notes">
          Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.
        </Tooltip>

        <Tooltip color="blue" variant="bold" title="Archive notes">
          Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.
        </Tooltip>
        <Tooltip color="blue" variant="light" title="Archive notes">
          Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.
        </Tooltip>

        <Tooltip color="pink" variant="bold" title="Archive notes">
          Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.
        </Tooltip>
        <Tooltip color="pink" variant="light" title="Archive notes">
          Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.
        </Tooltip>

        <Tooltip color="green" variant="bold" title="Archive notes">
          Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.
        </Tooltip>
        <Tooltip color="green" variant="light" title="Archive notes">
          Lorem ipsum dolor sit amet consectetur adipisicing elit oluptatum tenetur.
        </Tooltip>
      </div>

      <div className="toast-grid">
        <Toast variant="success" title="Success">
          Your work has been saved
        </Toast>
        <Toast variant="warning" title="Warning">
          A network error was detected
        </Toast>
        <Toast variant="information" title="Information">
          Please read updated information
        </Toast>
        <Toast variant="error" title="Error">
          Please re-save your work again
        </Toast>
      </div>
    </main>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)