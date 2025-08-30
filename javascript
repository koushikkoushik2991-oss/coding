<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Koushik | Portfolio</title>
  <style>
    * {margin:0; padding:0; box-sizing:border-box; font-family:Arial, sans-serif;}

    body {
      background:#f4f4f9;
      color:#333;
      line-height:1.6;
    }

    header {
      background:#222;
      color:#fff;
      padding:20px 40px;
      text-align:center;
    }

    header h1 {font-size:2.5rem;}
    header p {font-size:1.2rem; color:#ccc;}

    nav {
      margin-top:15px;
    }
    nav a {
      color:#fff;
      margin:0 10px;
      text-decoration:none;
      font-weight:bold;
    }
    nav a:hover {color:#ff9800;}

    section {
      padding:40px 20px;
      max-width:1000px;
      margin:auto;
    }

    h2 {
      text-align:center;
      margin-bottom:20px;
      color:#222;
    }

    .about, .projects, .contact {
      background:#fff;
      margin:20px 0;
      padding:30px;
      border-radius:10px;
      box-shadow:0 2px 6px rgba(0,0,0,0.1);
    }

    .projects .card {
      background:#fafafa;
      padding:15px;
      border-radius:8px;
      margin:10px 0;
      box-shadow:0 1px 4px rgba(0,0,0,0.1);
      transition:0.3s;
    }
    .projects .card:hover {
      transform:scale(1.03);
    }

    footer {
      text-align:center;
      padding:15px;
      background:#222;
      color:#fff;
      margin-top:30px;
    }

    button {
      padding:10px 20px;
      border:none;
      background:#ff9800;
      color:#fff;
      border-radius:5px;
      cursor:pointer;
      transition:0.3s;
    }
    button:hover {background:#e68900;}
  </style>
</head>
<body>
  <header>
    <h1>Koushik</h1>
    <p>Web Developer | Programmer | Tech Enthusiast</p>
    <nav>
      <a href="#about">About</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>

  <section id="about" class="about">
    <h2>About Me</h2>
    <p>Hello! I am <b>Koushik</b>, a passionate web developer with skills in HTML, CSS, and JavaScript. 
    I enjoy creating modern, responsive websites and applications that provide great user experiences. 
    My goal is to continuously improve my skills and contribute to innovative projects.</p>
  </section>

  <section id="projects" class="projects">
    <h2>Projects</h2>
    <div class="card">
      <h3>Portfolio Website</h3>
      <p>A personal portfolio site to showcase my skills, projects, and contact details.</p>
    </div>
    <div class="card">
      <h3>JavaScript Calculator</h3>
      <p>A simple calculator built using HTML, CSS, and JavaScript with clean UI.</p>
    </div>
    <div class="card">
      <h3>Todo App</h3>
      <p>An interactive To-Do application where users can add, edit, and delete tasks.</p>
    </div>
  </section>

  <section id="contact" class="contact">
    <h2>Contact Me</h2>
    <p>Email: <a href="mailto:koushik@example.ckoushikkoushik2991@gmail.com</a></p>
    <p>Phone: +91 8778156487</p>
    <button onclick="sayHello()">Say Hello 👋</button>
  </section>

  <footer>
    <p>&copy; 2025 Koushik | All Rights Reserved</p>
  </footer>

  <script>
    function sayHello(){
      alert("Hello! Thanks for visiting my portfolio 😃");
    }
  </script>
</body>
</html>
