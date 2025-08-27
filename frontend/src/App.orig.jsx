





import React, { useState, useRef } from "react";

export default function App() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [contact, setContact] = useState(""); 
  const [imageFile, setImageFile] = useState(null);
  const [voiceFile, setVoiceFile] = useState(null);
  const [recording, setRecording] = useState(false);
  const [language, setLanguage] = useState("en"); 
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [locationDetected, setLocationDetected] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  // Translations
  const translations = {
    en: {
      title: "Username",
      description: "Issue Description",
      category: "Issue Category",
      contact: "Contact Number",
      voice: "Voice Recording",
      photo: "Upload Photo",
      submit: "Submit Complaint",
      selectIssue: "-- Select an Issue --",
      issues: {
        pothole: "Pothole(s)",
        garbage: "Garbage",
        streetlight: "Broken Streetlight",
        water: "Water Logging",
        cow: "Stray cow(s)",
      },
      start: "Start Recording",
      stop: "Stop Recording",
      appTitle: "Voice Forum Application",
      appDesc: "Help us improve your neighborhood in under 30 seconds.",
      langBtn: "Switch to Hindi",
      location: "Detect My Location",
      lat: "Latitude",
      long: "Longitude",
      success: "Location successfully detected",
    },
    hi: {
      title: "उपयोगकर्ता नाम",
      description: "समस्या का विवरण",
      category: "समस्या श्रेणी",
      contact: "संपर्क नंबर",
      voice: "वॉइस रिकॉर्डिंग",
      photo: "फोटो अपलोड करें",
      submit: "शिकायत दर्ज करें",
      selectIssue: "-- समस्या चुनें --",
      issues: {
        pothole: "गड्ढे",
        garbage: "कचरा",
        streetlight: "टूटी स्ट्रीट लाइट",
        water: "पानी भराव",
        cow: "आवारा गाय",
      },
      start: "रिकॉर्डिंग शुरू करें",
      stop: "रिकॉर्डिंग रोकें",
      appTitle: "वॉइस फोरम एप्लिकेशन",
      appDesc: "30 सेकंड से कम समय में अपने क्षेत्र को बेहतर बनाने में मदद करें।",
      langBtn: "Switch to English",
      location: "मेरी लोकेशन पता करें",
      lat: "अक्षांश",
      long: "देशांतर",
      success: "लोकेशन सफलतापूर्वक मिली",
    },
  };

  const t = translations[language];

  // Location Detection
  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLatitude(pos.coords.latitude);
          setLongitude(pos.coords.longitude);
          setLocationDetected(true);
        },
        (err) => {
          console.error(err);
          alert("Unable to fetch location!");
        }
      );
    } else {
      alert("Geolocation not supported in this browser!");
    }
  };

  // Image select
  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  // Start/Stop recording
  const toggleRecording = async () => {
    if (!recording) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaRecorderRef.current = new MediaRecorder(stream);
        audioChunksRef.current = [];

        mediaRecorderRef.current.ondataavailable = (e) => {
          if (e.data.size > 0) {
            audioChunksRef.current.push(e.data);
          }
        };

        mediaRecorderRef.current.onstop = () => {
          const blob = new Blob(audioChunksRef.current, { type: "audio/webm" });
          const file = new File([blob], "recording.webm", { type: "audio/webm" });
          setVoiceFile(file);
        };

        mediaRecorderRef.current.start();
        setRecording(true);
      } catch (err) {
        console.error("Mic access error:", err);
        alert("Microphone access denied!");
      }
    } else {
      mediaRecorderRef.current.stop();
      setRecording(false);
    }
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("category", category);
    formData.append("contactNumber", contact);
    if (latitude) formData.append("latitude", latitude);
    if (longitude) formData.append("longitude", longitude);
    if (imageFile) formData.append("image", imageFile);
    if (voiceFile) formData.append("audio", voiceFile);

    try {
      const res = await fetch("http://localhost:5000/api/complaints", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        alert("Complaint submitted successfully!");
      } else {
        alert("Failed to submit complaint");
      }
    } catch (err) {
      console.error("Error:", err);
      alert("Something went wrong");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-6 bg-cover bg-center"
      style={{ backgroundImage: "url('examples/rural_area_image.jpg')" }}
    >
      <div className="bg-white/90 rounded-2xl shadow-lg p-8 w-full max-w-2xl backdrop-blur-sm">
        <h1 className="text-2xl font-bold mb-2 text-center">{t.appTitle}</h1>
        <p className="text-gray-600 text-center mb-6">{t.appDesc}</p>

        {/* Language Switch */}
        <div className="flex justify-end mb-4">
          <button
            type="button"
            onClick={() => setLanguage(language === "en" ? "hi" : "en")}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 text-sm"
          >
            {t.langBtn}
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Username */}
          <label className="block text-sm font-medium mb-2">{t.title}</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 mb-4"
            required
          />

          {/* Contact */}
          <label className="block text-sm font-medium mb-2">{t.contact}</label>
          <input
            type="tel"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 mb-4"
            required
          />

          {/* Description */}
          <label className="block text-sm font-medium mb-2">{t.description}</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 mb-4"
            required
          />

          {/* Category */}
          <label className="block text-sm font-medium mb-2">{t.category}</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 mb-6"
            required
          >
            <option value="">{t.selectIssue}</option>
            <option value="pothole">{t.issues.pothole}</option>
            <option value="garbage">{t.issues.garbage}</option>
            <option value="streetlight">{t.issues.streetlight}</option>
            <option value="water">{t.issues.water}</option>
            <option value="cow">{t.issues.cow}</option>
          </select>

          {/* Location Detection */}
          <div className="mb-6">
            <button
              type="button"
              onClick={detectLocation}
              className="w-full py-2 rounded-lg bg-green-500 text-white hover:bg-green-600"
            >
              {t.location}
            </button>
            {latitude && longitude && (
              <div className="mt-3">
                <label className="block text-sm font-medium">{t.lat}</label>
                <input
                  type="text"
                  value={latitude}
                  readOnly
                  className="w-full border border-gray-300 rounded-lg p-2 mb-2"
                />
                <label className="block text-sm font-medium">{t.long}</label>
                <input
                  type="text"
                  value={longitude}
                  readOnly
                  className="w-full border border-gray-300 rounded-lg p-2"
                />
                {locationDetected && (
                  <p className="text-green-600 text-sm mt-2"> {t.success}</p>
                )}
              </div>
            )}
          </div>

          {/* Voice Recording */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">{t.voice}</label>
            <button
              type="button"
              onClick={toggleRecording}
              className={`w-full py-2 rounded-lg ${
                recording ? "bg-red-500" : "bg-green-500"
              } text-white`}
            >
              {recording ? t.stop : t.start}
            </button>
            {voiceFile && (
              <audio
                controls
                src={URL.createObjectURL(voiceFile)}
                className="mt-2 w-full"
              />
            )}
          </div>

          {/* Image Upload */}
          <label className="block text-sm font-medium mb-2">{t.photo}</label>
          <input
            type="file"
            onChange={handleFileChange}
            className="w-full border border-gray-300 rounded-lg p-2 mb-4"
          />
          {imageFile && (
            <p className="text-sm mb-4">Selected file: {imageFile.name}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
          >
            {t.submit}
          </button>
        </form>
      </div>
    </div>
  );
}
