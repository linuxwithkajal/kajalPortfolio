import { FaDownload } from "react-icons/fa"

const Navbar = () => {
  return (

    <nav>

      <h2 className="logo">[AK]</h2>

      <ul>

        <li><a href="#home">Home</a></li>

        <li><a href="#about">About</a></li>

        <li><a href="#skills">Skills</a></li>

        <li><a href="#projects">Projects</a></li>

        <li><a href="#contact">Contact</a></li>

      </ul>

      <button className="cv-btn">

        <FaDownload />

        CV

      </button>

    </nav>

  )
}

export default Navbar