---
layout: default
title: About the Team
---

<style>
.main-content a.linkedin-icon,
.main-content a.linkedin-icon:hover,
.main-content a.linkedin-icon:focus {
  display: inline-block;
  background: transparent !important;
  background-image: none !important;
  text-decoration: none !important;
  box-shadow: none !important;
  border: none !important;
}

.linkedin-icon img {
  width: 28px !important;
  height: 28px !important;
  border: none !important;
  border-radius: 0 !important;
  box-shadow: none !important;
  background: transparent !important;
  filter: invert(29%) sepia(98%) saturate(1466%) hue-rotate(180deg) brightness(90%) contrast(96%);
  transition: transform 0.2s ease;
}

.linkedin-icon:hover img {
  transform: scale(1.2);
}

.linkedin-icon::before,
.linkedin-icon::after {
  display: none !important;
}

/* Team grid: 3 columns x 2 rows */
.team-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2rem 1.5rem;margin:2rem 0 3rem}
.team-card{display:flex;flex-direction:column;align-items:center;text-align:center;gap:.5rem;padding:1.5rem 1.25rem;
  background:var(--surface);border:var(--ink-border);border-radius:.5rem;box-shadow:var(--offset-pink)}
.team-card:nth-child(even){background:var(--surface-yellow);box-shadow:var(--offset-blue)}
.team-card .team-photo{width:140px;height:140px;object-fit:cover;border-radius:50%;border:var(--ink-border);box-shadow:3px 3px 0 var(--pink)}
.main-content .team-card h3{margin:.5rem 0 0;font-size:1.3rem}
.team-role{font-family:var(--font-label);font-size:.75rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--magenta)}
.team-card p{margin:0;font-size:.95rem;color:var(--ink-soft);text-align:left}
@media (max-width:900px){.team-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:600px){.team-grid{grid-template-columns:1fr}}
</style>

<div class="chapter-banner" style="background-image:url('{{ '/images/collage/curious_george.jpeg' | relative_url }}')">
  <span class="chapter-kicker">ABOUT &amp; METHODOLOGY</span>
  <h1>About the Team</h1>
  <p>Get to know us a little bit better!</p>
</div>

<div class="team-grid">

  <div class="team-card">
    <img class="team-photo" src="{{ '/images/IMG_4241.jpeg' | relative_url }}" alt="Photo of Olivia Lam">
    <h3>Olivia Lam</h3>
    <span class="team-role">Project Manager</span>
    <a class="linkedin-icon" href="https://www.linkedin.com/in/olivia-lam-6a056a259/" target="_blank" rel="noopener noreferrer"><img src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/linkedin.svg" alt="Olivia on LinkedIn"></a>
    <p>Olivia is a second-year Statistics & Data Science major with a Film minor. She is from Canada and enjoys sewing.</p>
    <p>Her primary role is coordinating the project, organizing team responsibilities, and overseeing the overall research process. She also was in charge of debugging and adding features to the website.</p>
  </div>

  <div class="team-card">
    <img class="team-photo" src="{{ '/images/IMG_0925.jpeg' | relative_url }}" alt="Photo of Spoorthi Saranu">
    <h3>Spoorthi Saranu</h3>
    <span class="team-role">Data Specialist</span>
    <a class="linkedin-icon" href="https://www.linkedin.com/in/spoorthi-saranu/" target="_blank" rel="noopener noreferrer"><img src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/linkedin.svg" alt="Spoorthi on LinkedIn"></a>
    <p>Spoorthi is a second-year Statistics and Data Science major with a Data Science Engineering minor. She is from Charlotte, North Carolina, and loves kombucha.</p>
    <p>Her primary role is working with the dataset and supporting the data organization and analytical process. She assisted with website design and writing.</p>
  </div>

  <div class="team-card">
    <img class="team-photo" src="{{ '/images/IMG_4095.jpeg' | relative_url }}" alt="Photo of Madison Rebaud">
    <h3>Madison Rebaud</h3>
    <span class="team-role">Web Designer</span>
    <a class="linkedin-icon" href="https://www.linkedin.com/in/madison-rebaud-230907300/" target="_blank" rel="noopener noreferrer"><img src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/linkedin.svg" alt="Madison on LinkedIn"></a>
    <p>Madison is a third-year Art History major with a French minor. She is from San Francisco, California, and enjoys getting lost in museums.</p>
    <p>Her primary role is contributing to the visual design and presentation of the website. She participated in data analysis and writing. </p>
  </div>

  <div class="team-card">
    <img class="team-photo" src="{{ '/images/Updated headshot.jpg' | relative_url }}" alt="Photo of Anika Chatradhi">
    <h3>Anika Chatradhi</h3>
    <span class="team-role">Content Developer</span>
    <a class="linkedin-icon" href="https://www.linkedin.com/in/anika-chatradhi/" target="_blank" rel="noopener noreferrer"><img src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/linkedin.svg" alt="Anika on LinkedIn"></a>
    <p>Anika is a third-year Statistics and Data Science major with a History minor. She is from San Jose, California.</p>
    <p>Her primary role is developing and organizing the written content that supports the project's argument.</p>
  </div>

  <div class="team-card">
    <img class="team-photo" src="{{ '/images/murad.jpg' | relative_url }}" alt="Photo of Murad Cajee">
    <h3>Murad Cajee</h3>
    <span class="team-role">Data Visualization Specialist</span>
    <a class="linkedin-icon" href="https://www.linkedin.com/in/muradcajee/" target="_blank" rel="noopener noreferrer"><img src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/linkedin.svg" alt="Murad on LinkedIn"></a>
    <p>Murad is a second-year Digital Humanities major from Stockton, California. He enjoys exploring fashion, music, and entrepreneurship, and hopes to start his own creative business someday.</p>
    <p>His primary role is developing, designing and embedding the visualizations that communicate our project's findings. He also participated in analysis of said visualizations.</p>
  </div>

  <div class="team-card">
    <img class="team-photo" src="{{ '/images/IMG_0119.JPG' | relative_url }}" alt="Photo of Vivienne Alandy">
    <h3>Vivienne Alandy</h3>
    <span class="team-role">Editor</span>
    <a class="linkedin-icon" href="https://www.linkedin.com/in/viviennealandy/" target="_blank" rel="noopener noreferrer"><img src="https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/linkedin.svg" alt="Vivienne on LinkedIn"></a>
    <p>Vivienne is a third-year Sociology major with a Public Affairs minor. She is from Santa Clarita, California, and has been dancing since she was five.</p>
    <p>Her primary role is reviewing and editing the project's written content for clarity, consistency, and quality.</p>
  </div>

</div>

# Gen-AI Use Disclosure

In accordance with course methodology standards, our project team discloses the use of Generative AI tools during our research and web design workflow:
* **Tableau Formatting & Visualization Assistance**: Our team utilized AI assistants specifically for technical guidance on adjusting chart formatting, troubleshooting calculation fields, and fine-tuning visual layout settings in Tableau.
* **Verification & Evaluation**: All AI-suggested software instructions were manually tested, evaluated, and adapted directly within Tableau by team members to ensure data accuracy and visual clarity before publishing.

---

# Acknowledgments

We would like to thank our instructor, **Dr. Wendy Kurtz**, and teaching
assistant, **Pietro Santachiara**, in *Introduction to Digital Humanities 101* for their guidance throughout the quarter. We also acknowledge the UCLA Digital Humanities program for providing the academic platform to present this work.

We are also grateful to _The Pudding_ for publishing _Bears Will Be Boys_ and making its datasets publicly available.

Finally, we would like to acknowledge the researchers,
writers, and scholars whose work informed our understanding
of gender representation in children's literature.
