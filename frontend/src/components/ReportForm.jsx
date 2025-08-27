import React, { useState, useRef, useEffect } from 'react'

export default function ReportForm() {
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [recording, setRecording] = useState(false)
  const [audioUrl, setAudioUrl] = useState(null)
  const [audioFile, setAudioFile] = useState(null)
  const [timer, setTimer] = useState(0)
  const timerRef = useRef(null)
  const mediaRecorderRef = useRef(null)
  const chunksRef = useRef([])

  const [latitude, setLatitude] = useState('')
  const [longitude, setLongitude] = useState('')
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const [statusMessage, setStatusMessage] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview)
      if (audioUrl) URL.revokeObjectURL(audioUrl)
    }
  }, [imagePreview, audioUrl])

  // Image handlers
  const handleImageChange = (e) => {
    const f = e.target.files[0]
    if (f && f.type.startsWith('image/')) {
      setImageFile(f)
      setImagePreview(URL.createObjectURL(f))
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const f = e.dataTransfer.files && e.dataTransfer.files[0]
    if (f && f.type.startsWith('image/')) {
      setImageFile(f)
      setImagePreview(URL.createObjectURL(f))
    }
  }
  const handleDragOver = (e) => e.preventDefault()

  // Recording handlers
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mr = new MediaRecorder(stream, { mimeType: 'audio/webm' })
      mediaRecorderRef.current = mr
      chunksRef.current = []

      mr.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunksRef.current.push(e.data)
      }

      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        setAudioFile(blob)
        const url = URL.createObjectURL(blob)
        setAudioUrl(url)
        clearInterval(timerRef.current)
        setTimer(0)
      }

      mr.start()
      setRecording(true)
      timerRef.current = setInterval(() => setTimer((t) => t + 1), 1000)
    } catch (err) {
      console.error('Microphone error', err)
      alert('Please allow microphone access')
    }
  }

  const stopRecording = () => {
    const mr = mediaRecorderRef.current
    if (mr && mr.state !== 'inactive') {
      mr.stop()
      setRecording(false)
    }
  }

  // Location
  const detectLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation not supported')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(pos.coords.latitude.toFixed(6))
        setLongitude(pos.coords.longitude.toFixed(6))
        setStatusMessage({ type: 'success', text: 'Location detected successfully' })
        setTimeout(() => setStatusMessage(null), 3000)
      },
      (err) => {
        console.error(err)
        setStatusMessage({ type: 'error', text: 'Unable to detect location' })
        setTimeout(() => setStatusMessage(null), 3000)
      }
    )
  }

  // Submit
  const handleSubmit = async (e) => {
    e?.preventDefault()
    if (!imageFile && !audioFile) {
      alert('Please upload an image or record audio')
      return
    }

    const formData = new FormData()
    if (imageFile) formData.append('image', imageFile)
    if (audioFile) formData.append('audio', audioFile, 'recording.webm')
    formData.append('latitude', latitude)
    formData.append('longitude', longitude)
    formData.append('name', name)
    formData.append('description', description)

    try {
      setSubmitting(true)
      setStatusMessage({ type: 'info', text: 'Uploading...' })
      const res = await fetch('/api/complaints', {
        method: 'POST',
        body: formData
      })
      if (!res.ok) throw new Error('Upload failed')
      const data = await res.json()
      setStatusMessage({ type: 'success', text: 'Report submitted successfully' })
      // reset
      setImageFile(null); setImagePreview(null)
      setAudioFile(null); setAudioUrl(null)
      setName(''); setDescription(''); setLatitude(''); setLongitude('')
      setTimeout(() => setStatusMessage(null), 3000)
    } catch (err) {
      console.error(err)
      setStatusMessage({ type: 'error', text: 'Submission failed' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Image upload */}
      <div onDrop={handleDrop} onDragOver={handleDragOver} className="border border-dashed rounded-lg p-4 bg-gray-50">
        <label htmlFor="image" className="cursor-pointer flex items-center gap-4">
          <div className="w-28 h-20 bg-white rounded-md flex items-center justify-center overflow-hidden border">
            {imagePreview ? (
              <img src={imagePreview} alt="preview" className="w-full h-full object-cover" />
            ) : (
              <div className="text-sm text-gray-500 px-2 text-center">Upload Image</div>
            )}
          </div>
          <div>
            <div className="text-sm font-medium">Drag & drop or click to upload</div>
            <div className="text-xs text-gray-500 mt-1">Supported: jpg, png, webp</div>
          </div>
        </label>
        <input id="image" type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
      </div>

      {/* Example thumbnails */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-md overflow-hidden border"><img src="/examples/pothole.png" className="w-full h-20 object-cover" alt="example" /></div>
        <div className="rounded-md overflow-hidden border"><img src="/examples/garbage.png" className="w-full h-20 object-cover" alt="example" /></div>
      </div>

      {/* Recording */}
      <div className="flex items-center gap-4">
        <div>
          <button type="button" onClick={recording ? stopRecording : startRecording} className={`px-4 py-2 rounded-lg text-white ${recording ? 'bg-red-500' : 'bg-green-600'}`}>
            {recording ? 'Stop' : 'Record'}
          </button>
        </div>
        <div className="text-sm text-gray-600">{recording ? `Recording: ${timer}s` : audioFile ? 'Recorded' : 'Not recorded'}</div>
        {audioUrl && <audio controls src={audioUrl} className="ml-auto" />}
      </div>

      {/* Location + name */}
      <div className="flex gap-3">
        <div className="flex-1">
          <button type="button" onClick={detectLocation} className="w-full bg-blue-600 text-white py-2 rounded-lg">Detect My Location</button>
        </div>
        <div className="flex-1">
          <input value={latitude} readOnly placeholder="Latitude" className="w-full border p-2 rounded-lg" />
        </div>
        <div className="flex-1">
          <input value={longitude} readOnly placeholder="Longitude" className="w-full border p-2 rounded-lg" />
        </div>
      </div>

      <div>
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="Name (Optional)" className="w-full border p-2 rounded-lg" />
      </div>

      <div>
        <textarea value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Description (optional)" className="w-full border p-3 rounded-lg" rows={4}></textarea>
      </div>

      {/* Status message */}
      {statusMessage && (
        <div className={`p-3 rounded-md text-sm ${statusMessage.type === 'success' ? 'bg-green-50 text-green-800' : statusMessage.type === 'error' ? 'bg-red-50 text-red-800' : 'bg-gray-50 text-gray-800'}`}>
          {statusMessage.text}
        </div>
      )}

      <div className="flex gap-3">
        <button disabled={submitting} type="submit" className="flex-1 bg-indigo-600 text-white py-3 rounded-lg font-semibold disabled:opacity-60">{submitting ? 'Submitting...' : 'Submit Report'}</button>
        <button type="button" onClick={() => { setImageFile(null); setImagePreview(null); setAudioFile(null); setAudioUrl(null); setName(''); setDescription('') }} className="px-4 py-3 border rounded-lg">Clear</button>
      </div>
    </form>
  )
}
