
  import {
  FaReact,
  FaNodeJs,
  FaDocker,
  FaPython,
  FaAws

} from "react-icons/fa"

import {
  SiMongodb,
  SiKubernetes,
  SiJavascript,
  SiClaude,
  SiMysql
} from "react-icons/si"


const Hero = () => {
  return (
  

    <>

      {/* HERO SECTION */}

     <section id="home" className="hero">
  <div className="particles">
    <span></span>
    <span></span>
    <span></span>
    <span></span>
    <span></span>
  </div>

  <h1>
    Hi, I'm
    <span> Kajal</span>
  </h1>

  <p>
    MERN Full Stack Developer |
  </p>
</section>

      {/* ABOUT SECTION */}

      <section id="about" className="about">

        {/* LEFT SIDE */}

        <div className="about-left">

          <h2>About Me</h2>

          <h3 className="about-heading">
            Turning ideas into scalable cloud infrastructure,
            intelligent automation, and AI-powered systems.
          </h3>

          <p>
I actively work with technologies like React, Node.js, MongoDB, SQL, Express.js, Docker, Kubernetes, GitHub Actions, Linux, and cloud-native tools to create modern web platforms and intelligent systems.

I am also deeply interested in AI Agents, Generative AI, and AI-powered automation tools. I love experimenting with AI workflows, autonomous agents, prompt engineering, and integrating tools like Claude, OpenAI APIs, LangChain, n8n, and AI productivity systems into real-world applications.

Some of the areas I enjoy working on include:</p>




<ul>

<li>• Cloud Infrastructure & AWS Deployment</li>
<li>• Docker & Kubernetes Orchestration</li>
<li>• AI Agents & Automation Systems</li>
<li>• MERN Stack Development</li>
<li>• MongoDB & SQL Database Design</li>
<li>• Infrastructure as Code (Terraform/OpenTofu)</li>
<li>• AI Tools Integration & Workflow Automation 
</li>

</ul>




<p>I am currently pursuing my Bachelor of Technology in Computer Science at Eklavya University while continuously learning advanced technologies in cloud computing, distributed systems, DevOps engineering, AI engineering, and scalable application architecture.

Beyond coding, I enjoy exploring futuristic technologies, building creative side projects, solving real-world problems through automation, and continuously improving my development workflow. I believe in creating technology that is not only functional but also intelligent, scalable, and impactful.

My goal is to build innovative products that combine cloud computing, artificial intelligence, and
modern software engineering to create next-generation digital experiences.
            
          
          </p>

        </div>


        {/* RIGHT SIDE */}

        <div className="about-right">
             <h2>Skills & Stack</h2>

          <div className="about-right">

  <div className="skill-card">
    <FaReact className="skill-icon" />
    <h3>React</h3>
    <p>Modern UI Development</p>
  </div>

  <div className="skill-card">
    <FaNodeJs className="skill-icon" />
    <h3>Node.js</h3>
    <p>Backend APIs & Server</p>
  </div>

  <div className="skill-card">
    <SiMongodb className="skill-icon" />
    <h3>MongoDB</h3>
    <p>NoSQL Database</p>
  </div>

  <div className="skill-card">
    <SiMysql className="skill-icon" />
    <h3>SQL</h3>
    <p>Database Management</p>
  </div>

  <div className="skill-card">
    <FaDocker className="skill-icon" />
    <h3>Docker</h3>
    <p>Containerization</p>
  </div>

  <div className="skill-card">
    <SiKubernetes className="skill-icon" />
    <h3>Kubernetes</h3>
    <p>Container Orchestration</p>
  </div>

  <div className="skill-card">
    <FaPython className="skill-icon" />
    <h3>Python</h3>
    <p>Automation & AI</p>
  </div>

  <div className="skill-card">
    <FaAws className="skill-icon" />
    <h3>AWS</h3>
    <p>Cloud Infrastructure</p>
  </div>

  <div className="skill-card">
    <SiClaude className="skill-icon" />
    <h3>Claude AI</h3>
    <p>AI Workflow Tools</p>
  </div>

  <div className="skill-card">
    <SiJavascript className="skill-icon" />
    <h3>JavaScript</h3>
    <p>Dynamic Web Apps</p>
  </div>

</div>

        </div>

      </section>

    </>

  )
}

export default Hero