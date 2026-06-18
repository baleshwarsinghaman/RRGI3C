import React from "react";

const Portfolio = () => {
  return (
    <div className="min-h-screen flex">
      {/* Left Sidebar */}
      <div className="w-1/3 bg-slate-900 text-white p-8">
        <div className="flex flex-col items-center">
          <img
            src="/profile.jpg"
            alt="Profile"
            className="w-40 h-40 rounded-full border-4 border-white"
          />
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">CONTACT</h2>
          <p>📞 7318454955</p>
          <p>✉️ ppandeyp00@gmail.com</p>
          <p>📍 Gorakhpur, UP</p>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">SKILLS</h2>
          <ul className="list-disc ml-5 space-y-2">
            <li>HTML</li>
            <li>CSS</li>
            <li>Java</li>
            <li>Python</li>
            <li>MySQL</li>
            <li>React</li>
          </ul>
        </div>

        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-4">LANGUAGES</h2>
          <ul className="list-disc ml-5">
            <li>English</li>
            <li>Hindi</li>
          </ul>
        </div>
      </div>

      {/* Right Content */}
      <div className="w-2/3 p-10 bg-gray-100">
        <h1 className="text-5xl font-bold text-gray-800">
          PRIYANSHU PANDEY
        </h1>

        <section className="mt-8">
          <h2 className="text-3xl font-semibold border-b-2 border-gray-500 pb-2">
            Profile
          </h2>
          <p className="mt-4 text-gray-700">
            B.Tech Computer Science student with knowledge of Java, Python,
            React, and Web Development. Interested in software development and
            problem-solving.
          </p>
        </section>

        <section className="mt-8">
          <h2 className="text-3xl font-semibold border-b-2 border-gray-500 pb-2">
            Education
          </h2>

          <div className="mt-4">
            <h3 className="font-bold text-xl">
              B.Tech in Computer Science Engineering
            </h3>
            <p>RR Institute of Modern Technology, Lucknow</p>
            <p>2024 - Present</p>
          </div>

          <div className="mt-4">
            <h3 className="font-bold text-xl">Diploma in CSE</h3>
            <p>MMIT, Sant Kabir Nagar</p>
            <p>2021 - 2024</p>
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-3xl font-semibold border-b-2 border-gray-500 pb-2">
            Projects
          </h2>

          <div className="mt-4">
            <h3 className="font-bold text-xl">E-Commerce Website</h3>
            <p>
              Built using Python, Django, HTML, CSS, Bootstrap and JavaScript.
            </p>
          </div>

          <div className="mt-4">
            <h3 className="font-bold text-xl">Resume Builder</h3>
            <p>
              Developed a Resume Builder using HTML, CSS and JavaScript with
              download functionality.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Portfolio;