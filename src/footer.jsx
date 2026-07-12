import { FaReact } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <p>
        Powered by <strong>OpenWeather API</strong>
      </p>

      <p>
        Built with <FaReact className="react-icon" /> React
      </p>

      <pre className="copyright">
        © 2026 dveloped by Kiran. All Rights Reserved.
      </pre>

    </footer>
  );
}

export default Footer;