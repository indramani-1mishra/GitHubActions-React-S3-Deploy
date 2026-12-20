import { Route, Routes } from 'react-router-dom'
import './App.css'

function App() {

  return (
    <Routes>
      <Route path="/" element={<div><div className="m-auto max-w-full text-center mt-10 p-20 border-2 border-gray-300 rounded-lg shadow-lg bg-gray-300">
      <h1 className="text-3xl font-bold">Vite + React</h1>
      <p>i have created a new React app with Vite to test my deployment setup. on aws s3 with cloudfront</p>
      <p>using the following technologies:</p>
      <ul>
        <li>Vite</li>
        <li>React</li>
        <li>AWS S3</li>
        <li>CloudFront</li>
         <li>Vite</li>
        <li>React</li>
        <li>AWS S3</li>
        <li>CloudFront</li>
      </ul>
     <p> i also integrated with ci/cd</p>
     <p> i have also added tailwindcss for styling</p>
     <p> i have also added typescript for type checking</p>
    </div></div>} />

    <Route path="/about" element={<div><div className="m-auto max-w-full text-center mt-10 p-20 border-2 border-gray-300 rounded-lg shadow-lg bg-gray-300">
      <h1 className="text-3xl font-bold">About Page</h1>
      <p>This is the about page of the application.</p>
    </div></div>} />
    </Routes>
  )
}

export default App
