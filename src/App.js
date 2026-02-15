// import Home from "./pages/Home";
// function App(){ return <Home/> }
// export default App;





import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";


function App() {
  return (
    
    <>
      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <section id="schemes" className="scheme">
        <h2>Government Schemes</h2>
        <ul>
          <li>PM Awas Yojana</li>
          <li>PM Kisan Samman Nidhi</li>
          <li>Ayushman Bharat Yojana</li>
          <li>Skill India Mission</li>
          <li>Ujjwala Yojana</li>
          <li>Digital India Mission</li>
        </ul>
      </section>

      <section id="help" className="notice">
        <h2>Help & Support</h2>
        <p>🤖 Hello! I am your AI Assistant.</p>
        <p>How can I help you today?</p>
        <ul>
          <li>✔ Apply for a scheme</li>
          <li>✔ Check application status</li>
          <li>✔ View government schemes</li>
          <li>✔ Contact support</li>
        </ul>
      </section>

      <section id="contact" className="scheme">
        <h2>Contact Us</h2>
        <p>📞 Helpline Number: <b>6388283057</b></p>
        <p>📧 Email: harshitbaranwal752@gmail.com</p>
      </section>

      <footer>
        <p>© 2026 State Government Portal</p>

      </footer>
      <Footer/>
    </>
  );
}

export default App;







