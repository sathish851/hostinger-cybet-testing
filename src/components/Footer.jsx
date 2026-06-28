import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div>
        <h3>Cyber Academy</h3>
        <p>Learn. Secure. Innovate.</p>
      </div>

      <div>
        <h4>Courses</h4>
        <ul>
          <li>Ethical Hacking</li>
          <li>Cloud Security</li>
          <li>Network Security</li>
          <li>Digital Forensics</li>
        </ul>
      </div>

      <div>
        <h4>Contact</h4>
        <p>info@cyberacademy.com</p>
        <p>+91 9876543210</p>
      </div>
    </footer>
  );
}

export default Footer;