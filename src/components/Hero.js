// function Hero(){
//  return(
//   <div className="hero">
//    <h1>Welcome to State Government Portal</h1>
//    <p>Digital Services for Citizens</p>
//    <button>Apply for Scheme</button>
//   </div>
//  )
// }
// export default Hero;


// import "./Hero.css";

// function Hero() {
//   return (
//     <div className="hero">
//       <div className="hero-content">
//         <h1>Welcome to State Government Portal</h1>
//         <p className="subtitle">
//           One Platform for All Government Services
//         </p>

//         <div className="hero-buttons">
//           <button className="primary-btn">Apply for Scheme</button>
//           <button className="secondary-btn">View Schemes</button>
//         </div>

//         <div className="stats">
//           <div className="stat-box">
//             <h2>150+</h2>
//             <p>Government Schemes</p>
//           </div>
//           <div className="stat-box">
//             <h2>10L+</h2>
//             <p>Registered Users</p>
//           </div>
//           <div className="stat-box">
//             <h2>24/7</h2>
//             <p>Online Services</p>
//           </div>
//         </div>
//       </div>

//       <div className="features">
//         <div className="feature-card">
//           <h3>📄 Easy Applications</h3>
//           <p>Apply for government schemes online without visiting offices.</p>
//         </div>
//         <div className="feature-card">
//           <h3>🔍 Track Status</h3>
//           <p>Track your application status anytime, anywhere.</p>
//         </div>
//         <div className="feature-card">
//           <h3>💳 Direct Benefits</h3>
//           <p>Get benefits directly into your bank account.</p>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Hero;
///////////////////////////////////////////////////////////////////////// isko use me 


import { useState } from "react";
// import "./Hero.css";

function Hero() {
  const [section, setSection] = useState("");

  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Welcome to State Government Portal</h1>
        <p className="subtitle">
          One Platform for All Government Services
        </p>

        <div className="hero-buttons">
          <button
            className="primary-btn"
            onClick={() => setSection("apply")}
          >
            Apply for Scheme
          </button>

          <button
            className="secondary-btn"
            onClick={() => setSection("view")}
          >
            View Schemes
          </button>
        </div>

        <div className="stats">
          <div className="stat-box">
            <h2>150+</h2>
            <p>Government Schemes</p>
          </div>
          <div className="stat-box">
            <h2>10L+</h2>
            <p>Registered Users</p>
          </div>
          <div className="stat-box">
            <h2>24/7</h2>
            <p>Online Services</p>
          </div>
        </div>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>📄 Easy Applications</h3>
          <p>Apply for government schemes online without visiting offices.</p>
        </div>
        <div className="feature-card">
          <h3>🔍 Track Status</h3>
          <p>Track your application status anytime, anywhere.</p>
        </div>
        <div className="feature-card">
          <h3>💳 Direct Benefits</h3>
          <p>Get benefits directly into your bank account.</p>
        </div>
      </div>

      {/* ===== CONDITIONAL CONTENT ===== */}

      {section === "apply" && (
        <div className="scheme">
          <h2>Apply for Scheme</h2>
          <form>
            <input type="text" placeholder="Enter Full Name" />
            <input type="text" placeholder="Enter Aadhaar Number" />
            <input type="text" placeholder="Enter Scheme Name" />
            <textarea placeholder="Enter Address"></textarea>
            <button className="primary-btn">Submit Application</button>
          </form>
        </div>
      )}

      {section === "view" && (
        <div className="scheme">
          <h2>Available Government Schemes</h2>
          <ul>
            <li>✔ PM Awas Yojana</li>
            <li>✔ PM Kisan Samman Nidhi</li>
            <li>✔ Ayushman Bharat Yojana</li>
            <li>✔ Skill India Mission</li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default Hero;



