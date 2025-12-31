import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaLaptopCode,
  FaServer,
  FaDatabase,
  FaCloudUploadAlt,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

const Hero = () => {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative">
        {/* Hero background only */}
        <div className="relative overflow-hidden bg-white min-h-[100vh] pb-40">
          {/* Gradient blobs */}
          <div className="absolute top-[-200px] right-[-200px] w-[500px] h-[500px] bg-gradient-to-br from-purple-300 to-pink-200 opacity-60 blur-[140px]" />
          <div className="absolute bottom-[-250px] right-[-150px] w-[600px] h-[600px] bg-gradient-to-br from-cyan-200 to-blue-200 opacity-50 blur-[160px]" />
          <div className="absolute top-[30%] left-[10%] w-[400px] h-[400px] bg-gradient-to-br from-gray-200 to-white opacity-40 blur-[120px]" />

          {/* Hero content */}
          <div className="relative max-w-7xl mx-auto px-6 py-28 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight">
                Hello, I’m <br />
                <span className="text-purple-600">Harish Kesavan</span>
              </h1>

              <p className="mt-6 text-lg text-slate-600 max-w-xl">
                I’m a Software Engineer from Chennai, Tamil Nadu, specializing
                in building efficient and user-centric web solutions.
              </p>

              <button
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="mt-8 px-6 py-3 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition cursor-pointer"
              >
                Say Hello!
              </button>

              {/* Stats */}
              <div className="mt-12 flex gap-3 flex-wrap">
                {[
                  ["1+", "Years Experience"],
                  ["2", "Projects Completed"],
                ].map(([value, label]) => (
                  <div
                    key={label}
                    className="bg-purple-200 px-6 py-4 rounded-lg"
                  >
                    <h3 className="text-2xl font-bold text-slate-900">
                      {value}
                    </h3>
                    <p className="text-sm text-slate-600">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right image */}
            <div className="flex justify-center">
              <div className="bg-white rounded-2xl shadow-xl p-1">
                <img
                  src="/profile.png"
                  alt="Profile"
                  className="w-[300px] rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FLOATING ABOUT CARD ================= */}
      <section className="relative -mt-32 z-10">
        <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-xl px-10 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* Image + socials */}
            <div className="relative flex justify-center">
              <div className="bg-gray-100 rounded-2xl p-6">
                <img
                  src="/profile.png"
                  alt="Profile"
                  className="w-[260px] rounded-xl"
                />
              </div>

              <div className="absolute bottom-[-18px] flex gap-4 bg-white px-5 py-3 rounded-xl shadow-lg">
                <ul className="flex gap-4">
                  <li>
                    <a
                      href="https://github.com/Harish-kesavan1"
                      target="_blank"
                      rel="noreferrer"
                      className="text-purple-600 hover:text-purple-800 transition text-xl"
                    >
                      <FaGithub />
                    </a>
                  </li>

                  <li>
                    <a
                      href="https://linkedin.com/in/harish-kesavan-"
                      target="_blank"
                      rel="noreferrer"
                      className="text-purple-600 hover:text-purple-800 transition text-xl"
                    >
                      <FaLinkedin />
                    </a>
                  </li>

                  {/* <li>
                    <a
                      href="https://facebook.com/yourusername"
                      target="_blank"
                      rel="noreferrer"
                      className="text-purple-600 hover:text-purple-800 transition text-xl"
                    >
                      <FaFacebook />
                    </a>
                  </li> */}

                  <li>
                    <a
                      href="https://instagram.com/harish_kesavan_"
                      target="_blank"
                      rel="noreferrer"
                      className="text-purple-600 hover:text-purple-800 transition text-xl"
                    >
                      <FaInstagram />
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Content */}
            <div>
              <h2 className="text-3xl font-bold text-slate-900 leading-snug">
                I am Professional <br /> Software Developer
              </h2>

              <p className="mt-6 text-slate-600">
                design and develop modern software applications, specializing in
                high-performance web solutions and backend services. I’m
                passionate about turning complex problems into simple, usable
                digital experiences.
              </p>

              <p className="mt-4 text-slate-600">
                I design and develop software for clients, with a focus on
                modern web applications and scalable web services.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition cursor-pointer">
                  My Project
                </button>

                <button
                  onClick={() => {
                    const link = document.createElement("a");
                    link.href = "/resume/Harish_Kesavan_Resume.pdf"; // path in public folder
                    link.download = "Harish_Kesavan_Resume.pdf";
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                  className="px-6 py-3 border border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition cursor-pointer"
                >
                  Download CV
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WORK PROCESS SECTION ================= */}
      <section className="relative bg-gray-100 -mt-112 pt-[28rem]">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* LEFT CONTENT */}
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Work Process
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                I work with a modern and reliable technology stack to build
                scalable, secure, and user-friendly software solutions. My focus
                is on writing clean code, following best practices, and choosing
                the right tools for each problem.
              </p>
            </div>

            {/* RIGHT CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* CARD 1 */}

              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                  <span className="text-purple-600 text-xl font-semibold">
                    <FaLaptopCode />
                  </span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">
                  Frontend Development
                </h3>
                <p className="text-sm text-slate-600">
                  Building responsive and interactive user interfaces using
                  React, HTML, CSS, JavaScript, Bootstrap, and Tailwind CSS.
                </p>
              </div>

              {/* CARD 2 */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                  <span className="text-purple-600 text-xl font-semibold">
                    <FaServer />
                  </span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">
                  Backend Development
                </h3>
                <p className="text-sm text-slate-600">
                  Developing secure and scalable backend services using Python,
                  Django, REST APIs, and JWT-based authentication.
                </p>
              </div>

              {/* CARD 3 */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                  <span className="text-purple-600 text-xl font-semibold">
                    <FaDatabase />
                  </span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">
                  Databases & Storage
                </h3>
                <p className="text-sm text-slate-600">
                  Working with relational databases such as SQLite, MySQL, and
                  PostgreSQL to store and manage application data efficiently.
                </p>
              </div>

              {/* CARD 4 */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center mb-4">
                  <span className="text-purple-600 text-xl font-semibold">
                    <FaCloudUploadAlt />
                  </span>
                </div>
                <h3 className="font-semibold text-slate-900 mb-2">
                  Tools & Deployment
                </h3>
                <p className="text-sm text-slate-600">
                  Using Git, GitHub, Postman, and basic AWS services like S3 and
                  Lambda for version control, testing, and deployment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="relative py-24 px-6 bg-gradient-to-r from-[#0f1e33] to-[#132844]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Turn Ideas into Real Products?
          </h2>

          <p className="text-slate-300 max-w-xl mx-auto mb-8">
            I specialize in modern web development using clean code, thoughtful
            UI, and scalable architecture. Actively seeking opportunities to
            work with teams that value innovation, quality, and continuous
            learning.
          </p>

          <button
            className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-md font-medium transition cursor-pointer"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Let’s work together
            <span>→</span>
          </button>
        </div>
      </section>
      <section className="bg-white py-24" id="contact">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Let’s discuss your Project
            </h2>
            <p className="text-slate-600 max-w-md mb-10">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration.
            </p>

            {/* INFO CARDS */}
            <div className="space-y-6">
              <div className="flex items-center gap-4 bg-white shadow-sm rounded-xl p-4 max-w-sm">
                <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Location:</p>
                  <p className="font-medium text-slate-800">
                    Chennai,Tamilnadu
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white shadow-sm rounded-xl p-4 max-w-sm">
                <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                  <FaEnvelope />
                </div>
                <div>
                  <p className="text-sm text-slate-500">My Email:</p>
                  <p className="font-medium text-slate-800">
                    harishkesavan170@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white shadow-sm rounded-xl p-4 max-w-sm">
                <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                  <FaPhoneAlt />
                </div>
                <div>
                  <p className="text-sm text-slate-500">Mobile no:</p>
                  <p className="font-medium text-slate-800">8270505186</p>
                </div>
              </div>
            </div>

            {/* SOCIAL ICONS */}
            <div className="flex gap-4 mt-10">
              {[
                {
                  icon: <FaLinkedin />,
                  link: "https://linkedin.com/in/harish-kesavan-",
                },
                {
                  icon: <FaGithub />,
                  link: "https://github.com/harish-kesavan1",
                },
                {
                  icon: <FaInstagram />,
                  link: "https://instagram.com/harish_kesavan_",
                },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 flex items-center justify-center rounded-lg border text-slate-500 hover:bg-purple-600 hover:text-white transition"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT FORM */}
          <div>
            <p className="text-slate-600 mb-8">
              There are many variations of passages of Lorem Ipsum available,
              but the majority have suffered alteration.
            </p>

            <form className="space-y-8">
              <input
                type="text"
                placeholder="Name*"
                className="w-full border-b border-slate-300 focus:border-purple-600 outline-none pb-2"
              />

              <input
                type="email"
                placeholder="Email*"
                className="w-full border-b border-slate-300 focus:border-purple-600 outline-none pb-2"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Location"
                  className="border-b border-slate-300 focus:border-purple-600 outline-none pb-2"
                />
                <input
                  type="text"
                  placeholder="Budget*"
                  className="border-b border-slate-300 focus:border-purple-600 outline-none pb-2"
                />
              </div>

              <input
                type="text"
                placeholder="Subject*"
                className="w-full border-b border-slate-300 focus:border-purple-600 outline-none pb-2"
              />

              <textarea
                rows="3"
                placeholder="Message*"
                className="w-full border-b border-slate-300 focus:border-purple-600 outline-none pb-2 resize-none"
              />

              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium transition cursor-pointer"
              >
                Submit →
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
