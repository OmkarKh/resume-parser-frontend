import { useState } from 'react'
import axios from 'axios'
import './App.css'
import Table from './components/Table'

function App() {
  const [files, setFiles] = useState(null)
  const [parsedPDF, setParsedPDF] = useState(null)
  const [errorMessage, setErrorMessage] = useState("")
  const [uploadLimitExceeded, setUploadLimitExceeded] = useState(false)
  const fileLimit = 5

  const handleChange = (e) => {
    if (e.target.files.length > fileLimit) {
      setUploadLimitExceeded(true)
      setErrorMessage("Please select upto 5 PDF resumes.")
    }
    else {
      setUploadLimitExceeded(false)
      setErrorMessage(null)
      setFiles(e.target.files)
    }
  }

  const handleUpload = async () => {
    setErrorMessage(null)
    const formData = new FormData();

    for (let i = 0; i < files.length; i++) {
      formData.append("pdf", files[i]);
    }

    try {
      const response = await axios.post("http://localhost:8000/upload", formData)
      const parsedPDF = response.data

      setParsedPDF(parsedPDF)
      setFiles(null)
    }
    catch (e) {
      setParsedPDF(null)
      setErrorMessage(e.response.data.message)
    }
  }

  const isUploadDisabled = !files || uploadLimitExceeded

  return (
    <div className="App">
      <h1>Resume Parser</h1>
      <form>
        <input type="text" placeholder="Email"></input>
        <input type="text" placeholder="Password"></input>
        <button type="submit">Sign In</button>
      </form>
      <a>Create an account?</a>
      <div className='fileUpload'>
        <input
          type='file'
          multiple
          accept='.pdf'
          onChange={handleChange}></input>
        <button onClick={handleUpload} disabled={isUploadDisabled}>Upload</button>
      </div>
      {errorMessage && <p style={{ color: "#ec4e4eff" }}>{errorMessage}</p>}

      {parsedPDF && (<>
        <h2>Resume Data</h2>
        <Table parsedPDF={parsedPDF} />
      </>)
      }
    </div >
  )
}

export default App
