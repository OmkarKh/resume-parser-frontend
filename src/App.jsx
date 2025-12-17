import { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [files, setFiles] = useState(null)
  const [parsedPDF, setParsedPDF] = useState(null)
  const [errorMessage, setErrorMessage] = useState("")

  const handleChange = (e) => {
    setFiles(e.target.files)
  }

  const handleUpload = async () => {
    const formData = new FormData();

    for (let i = 0; i < files.length; i++) {
      formData.append("pdf", files[i]);
    }

    try {
      const response = await axios.post("http://localhost:8000/upload", formData)
      const parsedPDF = response.data
      setParsedPDF(parsedPDF)
    }
    catch (e) {
      setErrorMessage(e.response.data.message)
    }
  }

  return (
    <>
      <h1>Resume Parser</h1>
      <input type='file' multiple onChange={handleChange}></input>
      <button onClick={handleUpload} disabled={!files}>Upload</button>
      {errorMessage && <p style={{ color: "#ec4e4eff" }}>{errorMessage}</p>}

      {parsedPDF && (<>
        <h2>Resume Data</h2>
        <table style={{ borderCollapse: "collapse", width: "100%" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "center" }}>Full Name</th>
              <th style={{ textAlign: "center" }}>First Name</th>
              <th style={{ textAlign: "center" }}>Last Name</th>
              <th style={{ textAlign: "center" }}>Email</th>
              <th style={{ textAlign: "center" }}>Phone</th>
              <th style={{ textAlign: "center" }}>LinkedIn</th>
              <th style={{ textAlign: "center" }}>GitHub</th>
            </tr>
          </thead>
          <tbody>
            {parsedPDF.map(element => <tr>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{element.fullName}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{element.firstName}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{element.lastName}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{element.fullEmail}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{element.phoneNumber}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{element.linkedInLink}</td>
              <td style={{ border: "1px solid #ccc", padding: "8px" }}>{element.gitHubLink}</td>
            </tr>)}
          </tbody>
        </table>
      </>)}
    </>
  )
}

export default App
