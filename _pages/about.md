---
layout: academic
permalink: /
excerpt: "Adam Umra — research in integrated sensing and communication, machine learning for signal processing, and reconfigurable intelligent surfaces at Ruhr University Bochum."
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<section class="profile" aria-labelledby="profile-name">
  <header class="profile-header">
    <div class="profile-heading">
      <h1 id="profile-name">Adam Umra</h1>
      <p class="profile-subtitle">PhD Student at Ruhr University Bochum</p>
    </div>
  </header>
  <div class="profile-intro">
    <div class="profile-copy">
      <p>I am a PhD student at the <a href="https://www.dks.ruhr-uni-bochum.de/">Chair of Digital Communication Systems</a> at <a href="https://www.ruhr-uni-bochum.de/en">Ruhr University Bochum</a>, Germany, advised by <a href="https://www.dks.ruhr-uni-bochum.de/en/profiles/aydin-sezgin/">Prof. Aydin Sezgin</a>.</p>
      <p>My research focuses on <strong>integrated sensing and communication (ISAC)</strong>, <strong>machine learning for signal processing</strong>, and <strong>localization and tracking</strong>. I work on cognitive radar, reconfigurable intelligent surfaces, and reliable wireless communication.</p>
      <p>I received my B.Sc. in 2021 and M.Sc. in 2023 in Electrical Engineering and Information Technology from Ruhr University Bochum.</p>
    </div>
    <figure class="profile-photo">
      <div class="profile-photo-frame">
        <img src="{{ '/images/portrait/profile-600.png' | relative_url }}"
          srcset="{{ '/images/portrait/profile-300.png' | relative_url }} 300w, {{ '/images/portrait/profile-600.png' | relative_url }} 600w, {{ '/images/portrait/profile-900.png' | relative_url }} 900w"
          sizes="(max-width: 700px) 270px, 300px"
          alt="Adam Umra" width="300" height="320" fetchpriority="high" draggable="false">
      </div>
      <figcaption>&copy; RUB, Marquard</figcaption>
    </figure>
  </div>
  <ul class="profile-links" aria-label="Contact and profiles">
    <li><a href="mailto:{{ site.author.email }}">Email</a></li>
    <li><a href="{{ site.author.googlescholar | escape }}">Google Scholar</a></li>
    <li><a href="https://www.linkedin.com/in/{{ site.author.linkedin }}">LinkedIn</a></li>
    <li><a href="https://github.com/{{ site.author.github }}">GitHub</a></li>
    <li><a href="https://www.dks.ruhr-uni-bochum.de/de/profiles/adam-umra/">University profile</a></li>
  </ul>
</section>

<section class="scroll-panel" aria-labelledby="news">
  <header class="scroll-panel-header">
    <div class="scroll-panel-title">
      <h2 id="news">News</h2>
      <p class="scroll-panel-hint" id="news-hint">Scroll for more news <span aria-hidden="true">↓</span></p>
    </div>
  </header>
  <div class="scroll-panel-viewport">
    <div class="news-box" role="region" aria-labelledby="news" aria-describedby="news-hint" tabindex="0">
      <ul class="news-list">
        {% assign news = site.data.news | sort: "date" | reverse %}
        {% for item in news %}
        <li><time datetime="{{ item.date }}">{{ item.label }}</time><span>{{ item.text | markdownify | remove: '<p>' | remove: '</p>' }}</span></li>
        {% endfor %}
      </ul>
    </div>
  </div>
</section>

<section class="scroll-panel" aria-labelledby="publications">
  <header class="scroll-panel-header">
    <div class="scroll-panel-title">
      <h2 id="publications">Publications</h2>
      <p class="scroll-panel-hint" id="publications-hint">Scroll for more publications <span aria-hidden="true">↓</span></p>
    </div>
    <p class="section-intro">See all publications on <a href="{{ site.author.googlescholar | escape }}">Google Scholar</a>.</p>
  </header>
  {% assign publications = site.data.publications_generated | sort: 'sort_date' | reverse %}
  <div class="scroll-panel-viewport">
    <div class="publications-box" role="region" aria-labelledby="publications" aria-describedby="publications-hint" tabindex="0">
      <ol class="publication-list">
        {% for paper in publications %}
        <li class="publication">
          <h3>{{ paper.title | escape }}</h3>
          <p class="publication-authors">{{ paper.authors | escape | replace: 'Adam Umra', '<strong>Adam Umra</strong>' }}</p>
          <p class="publication-venue"><em>{{ paper.venue | escape }}</em>{% if paper.status %} <span class="publication-status publication-status--{{ paper.status | slugify }}">{{ paper.status }}</span>{% endif %}</p>
          <ul class="publication-links" aria-label="Links for {{ paper.title | escape }}">
            {% assign reading_links = paper.display_links | default: paper.links %}
            {% for link in reading_links %}
            {% unless link.url contains 'doi.org/' %}
            <li><a href="{{ link.url | escape }}">{{ link.label }}</a></li>
            {% endunless %}
            {% endfor %}
          </ul>
        </li>
        {% endfor %}
      </ol>
    </div>
  </div>
</section>

<section aria-labelledby="experience">
  <h2 id="experience" class="section-heading">Experience</h2>
  <ul class="experience-list">
    <li>
      <p class="entry-meta">Feb. 2024–present · Bochum, Germany</p>
      <h3>Research Associate, Ruhr University Bochum</h3>
      <p>Research Associate at the <a href="https://www.dks.ruhr-uni-bochum.de/">Chair of Digital Communication Systems</a>.</p>
    </li>
    <li>
      <p class="entry-meta">Mar. 2022–Mar. 2023 · Bochum, Germany</p>
      <h3>Working Student in Wireless Communication / Connected Cars</h3>
      <p class="entry-organization">Volkswagen Infotainment GmbH</p>
      <p>Research in C-V2X, support for the team’s work in standardization organizations, and tool development in Python.</p>
    </li>
  </ul>
  <h3 class="experience-subheading">Education</h3>
  <ul class="experience-list">
    <li>
      <p class="entry-meta">Oct. 2021–Oct. 2023 · Ruhr University Bochum</p>
      <h4>M.Sc. in Electrical Engineering and Information Technology</h4>
      <p>Focus on communication technology, radio frequency, and artificial intelligence.</p>
    </li>
    <li>
      <p class="entry-meta">Oct. 2018–Oct. 2021 · Ruhr University Bochum</p>
      <h4>B.Sc. in Electrical Engineering and Information Technology</h4>
    </li>
  </ul>
</section>
