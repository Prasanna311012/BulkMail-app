import { useState } from 'react'
import axios from 'axios'
import * as XLSX from 'xlsx'

function App() {
  const [msg, setMsg] = useState("")
  const [status, setStatus] = useState(false)
  const [emailList, setEmailList] = useState([])

  function send() {
    setStatus(true)
    axios.post("https://bulkmail-app-jxao.onrender.com/sendmail", { msg: msg, emailList: emailList })
      .then(function (data) {
        if (data.data === true) {
          alert("Email sent successfully...")
          setStatus(false)
        }
        else {
          alert("Failed")
        }
      })
  }
  function handlefile(event) {
    const file = event.target.files[0]
    console.log(file)

    const reader = new FileReader()

    reader.onload = function (evt) {
      const data = evt.target.result
      const workbook = XLSX.read(data, { type: 'binary' })
      const sheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[sheetName]
      const emailList = XLSX.utils.sheet_to_json(worksheet, { header: 'A' })
      const totalemail = emailList.map(function (item) { return item.A })
      console.log(totalemail)
      setEmailList(totalemail)
    }

    reader.readAsBinaryString(file)
  }
  return (
    <div className='bg-gray-200 min-h-screen'>
      <div className='text-center pt-5 bg-gray-300'>
        <h1 className='text-2xl font-medium'>BulkMail 📧</h1>
        <h1 className='font-medium '>We can help your business with sending multiple emails at once</h1>
      </div>
      <div className='bg-white w-1/2 shadow-2xl flex flex-col mx-auto justify-center items-center text-black rounded-lg p-5 mt-5'>
        <textarea onChange={(e) => setMsg(e.target.value)} value={msg} className='w-[90%] h-52 outline-none py-2 px-2 border border-black rounded-md' placeholder='Hello , we’re excited to share our new update...'></textarea>
        <label htmlFor='file-upload' className="flex items-center justify-center w-[90%] p-6 mt-4 mb-2  border-2 border-dashed border-gray-400 rounded-md cursor-pointer bg-white hover:bg-gray-100 transition"> 
        <input onChange={handlefile} type='file' id='file-upload' className='hidden'></input>
        <span className="text-gray-600 font-medium">
              📁 Click to upload Excel file with emails
            </span>
        </label>
        <p>Total Emails in the file: {emailList.length}</p>
        <button onClick={send} className='bg-gray-600 hover:bg-gray-700 transition w-1/2 text-white font-medium px-2 py-1 mt-2 rounded-md'>{status ? "Sending...📨" : "Send 📩"}</button>
      </div>
      <footer className='text-center mt-44 bg-gray-300 py-3 px-2'>
        <p>&copy; 2025 BulkMail. All rights resrved</p>
      </footer>
    </div>
  )
}

export default App;
