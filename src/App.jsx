import { useState } from "react";
import video from '../public/document_5864070886776120043.mp4'
export default function App() {
  const [name, setName] = useState("");
  const [enteredName, setEnteredName] = useState("");

  const handleSubmit = () => {
    if (!name.trim()) return;
    setEnteredName(name);
  };

  const scrollToVideo = () => {
    document
      .getElementById("video-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  let back = ()=>{
    window.history.back()
  }
  return (
    <div dir="rtl" className="bg-gray-100 min-h-screen">
      {!enteredName ? (
        <section className="min-h-screen flex items-center justify-center px-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">
              من فضلك اكتب اسمك
            </h1>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="اكتب اسمك هنا"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button
              onClick={handleSubmit}
              className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition"
            >
              ادخل
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* الصفحة الثانية */}
          <section className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
            <h1 className="text-3xl sm:text-5xl font-bold mb-4">
              مرحباً {enteredName}
            </h1>

            <p className="text-lg sm:text-2xl text-gray-700 mb-6">
              من فضلك اضغط على السهم
            </p>

            <button
              onClick={scrollToVideo}
              className="text-5xl animate-bounce"
            >
              ⬇️
            </button>
          </section>

          {/* قسم الفيديو */}
          <section
            id="video-section"
            className="min-h-screen flex flex-col items-center justify-center px-4 py-10"
          >
            <h2 className="text-2xl sm:text-4xl font-bold text-center mb-6">
              من فضلك افتح الفيديو ده
            </h2>

            <div className="w-full max-w-4xl">
              <video
                controls
                className="w-full rounded-2xl shadow-xl"
              >
                <source src={video} type="video/mp4" />
                متصفحك لا يدعم تشغيل الفيديو.
              </video>
            </div>
          </section>
        </>
      )}
    </div>
  );
}