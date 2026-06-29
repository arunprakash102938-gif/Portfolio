import "./About.css";
function About() {
  return (
    <>
        <div className="container">
            <div><img src="profile.jpg" style={{ width: "420px", height: "auto" }}/></div>
            <div className="text">
              <p style={{color:"#ff6b2b",marginBottom:"20px"}}>About Me</p>
                <h1>A bit about <br/>who I am</h1>
                <p style={{
            marginBottom: "30px",
            fontSize: "15px",
            marginTop: "18px",
          }}>Creative Web & Full Stack Developer</p>
                <p>I am Arun Prakash K, a Computer Science and Engineering student at Karpagam College of Engineering. Passionate about Full Stack Development, I enjoy building modern web applications, learning new technologies, and solving real-world problems. I am committed to continuously improving my skills and contributing to innovative projects.</p>
                <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>C++</span>
          <span>Python</span>
          <span>DSA</span>
          <span>Java</span>
          <span>Git</span>
          <span>GitHub</span>
        </div>
            </div>
        </div>
      </>
  );
}

export default About;