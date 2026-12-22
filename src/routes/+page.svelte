
<script lang="ts">
    import Navbar from "../lib/components/Navbar.svelte";
    import ProjectCard from "../lib/components/ProjectCard.svelte";
    import { projects } from "../lib/data/projects";
</script>

<svelte:head>
    <title>Your Name | Portfolio</title>
    <meta
        name="description"
        content="Personal portfolio of Your Name, a computer science student and developer."
    />
</svelte:head>

<Navbar />

<main>

    <!-- HOME -->
    <section id="home" class="hero section">
        <div class="hero-content">
            <span class="eyebrow">COMPUTER SCIENCE STUDENT & DEVELOPER</span>

            <h1>
                Hi, I'm <span>Your Name.</span>
            </h1>

            <h2>
                I enjoy building things with technology.
            </h2>

            <p>
                I'm a computer science student interested in software
                development, artificial intelligence, and interactive
                experiences. I enjoy learning new technologies and
                turning ideas into projects.
            </p>

            <div class="hero-buttons">
                <a href="#projects" class="button primary">
                    View My Projects →
                </a>

                <a href="#contact" class="button secondary">
                    Get In Touch
                </a>
            </div>

            <div class="social-links">
                <a href="https://github.com/YOUR_USERNAME"
                   target="_blank"
                   rel="noopener noreferrer">
                    GitHub ↗
                </a>

                <a href="https://linkedin.com/in/YOUR_USERNAME"
                   target="_blank"
                   rel="noopener noreferrer">
                    LinkedIn ↗
                </a>
            </div>
        </div>
    </section>


    <!-- PROJECTS -->
    <section id="projects" class="section">
        <div class="section-heading">
            <span class="eyebrow">MY WORK</span>
            <h2>Featured Projects</h2>
            <p>
                A collection of things I've built, explored,
                and worked on.
            </p>
        </div>

        <div class="projects-grid">
            {#each projects as project}
                <ProjectCard {project} />
            {/each}
        </div>
    </section>


    <!-- ABOUT -->
    <section id="about" class="section about-section">
        <div class="section-heading">
            <span class="eyebrow">A LITTLE ABOUT ME</span>
            <h2>About Me</h2>
        </div>

        <div class="about-content">
            <div class="about-text">
                <p>
                    I'm a Computer Science student at the University
                    of Florida with an interest in building creative
                    and meaningful technology.
                </p>

                <p>
                    I enjoy working on projects that combine
                    programming, problem-solving, and creativity.
                    I'm particularly interested in artificial
                    intelligence, game development, and interactive
                    software.
                </p>

                <p>
                    Outside of coursework, I enjoy collaborating
                    with others, exploring new technologies, and
                    bringing personal project ideas to life.
                </p>
            </div>

            <div class="about-details">
                <h3>Education</h3>
                <p>
                    <strong>University of Florida</strong>
                    <br />
                    B.S. Computer Science
                    <br />
                    Minor in Digital Arts and Sciences
                    <br />
                    Expected Graduation: May 2028
                </p>

                <h3>Interests</h3>
                <div class="interest-tags">
                    <span>Software Development</span>
                    <span>Artificial Intelligence</span>
                    <span>Game Development</span>
                    <span>Computer Vision</span>
                    <span>Interactive Experiences</span>
                </div>
            </div>
        </div>

        <div class="skills">
            <h3>Technical Skills</h3>

            <div class="skill-tags">
                <span>Python</span>
                <span>C++</span>
                <span>Java</span>
                <span>JavaScript</span>
                <span>TypeScript</span>
                <span>C#</span>
                <span>HTML</span>
                <span>CSS</span>
                <span>Svelte</span>
                <span>React</span>
                <span>Unity</span>
                <span>Godot</span>
                <span>PyTorch</span>
                <span>Git</span>
            </div>
        </div>
    </section>


    <!-- RESUME -->
    <section id="resume" class="section resume-section">
        <div class="section-heading">
            <span class="eyebrow">MY EXPERIENCE</span>
            <h2>Resume</h2>

            <p>
                Interested in learning more about my education,
                experience, and technical background?
            </p>

            <a href="/resume.pdf" download class="button primary">
                Download Resume ↓
            </a>
        </div>
    </section>


    <!-- CONTACT -->
    <section id="contact" class="section contact-section">
        <div class="section-heading">
            <span class="eyebrow">GET IN TOUCH</span>
            <h2>Let's Connect!</h2>

            <p>
                Feel free to reach out if you'd like to connect,
                collaborate, or talk about technology.
            </p>

            <a href="mailto:YOUR_EMAIL@example.com" class="button primary">
                Email Me →
            </a>

            <div class="social-links">
                <a href="https://github.com/YOUR_USERNAME">
                    GitHub
                </a>

                <a href="https://linkedin.com/in/YOUR_USERNAME">
                    LinkedIn
                </a>
            </div>
        </div>
    </section>

</main>

<footer>
    <p>© 2026 Your Name. Built with SvelteKit.</p>
</footer>
