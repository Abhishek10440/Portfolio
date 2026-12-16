import './Footer.css'

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <div>
          © {new Date().getFullYear()} Abhishek Gupta — Full-Stack, .NET, Shopify &amp; AI Developer
        </div>
        <div className="footer-links">
          <a
            href="https://www.linkedin.com/in/abhishek-gupta-932bb53a1/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Abhishek10440"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a href="mailto:abhishekshah15137@gmail.com">Email</a>
          <a href="/Abhishek_Gupta_Resume.pdf" download="Abhishek_Gupta_Resume.pdf">
            Resume
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
