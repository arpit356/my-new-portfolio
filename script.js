const portfolioConfig = {
  name: 'Arpit Yadav',
  email: 'arpityadav82h@gmail.com',
  github: 'https://github.com/arpit356',
  linkedin: 'https://www.linkedin.com/in/arpit-yadav-92816436b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  resumePath: '/resume.pdf'
};

const setupNetworkBackground = () => {
  const canvas = document.getElementById('network-canvas');
  if (!canvas) return;

  const context = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = window.matchMedia('(max-width: 640px)');
  let nodes = [];
  let animationFrame;
  let width = 0;
  let height = 0;

  const createNodes = () => {
    const count = mobile.matches ? 32 : 58;
    nodes = Array.from({ length: count }, () => {
      let x = Math.random() * width;
      let y = Math.random() * height;

      if (x > width * 0.25 && x < width * 0.75 && y < height * 0.78) {
        x = Math.random() < 0.5 ? Math.random() * width * 0.2 : width * 0.8 + Math.random() * width * 0.2;
      }

      return {
        x,
        y,
        radius: Math.random() * 1.3 + 0.7,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        glow: Math.random() > 0.72
      };
    });
  };

  const resize = () => {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    createNodes();
    draw(0);
  };

  const draw = (time) => {
    context.clearRect(0, 0, width, height);

    nodes.forEach((node) => {
      if (!reduceMotion) {
        node.x += node.vx;
        node.y += node.vy;

        if (node.x < -20 || node.x > width + 20) node.vx *= -1;
        if (node.y < -20 || node.y > height + 20) node.vy *= -1;
      }
    });

    for (let firstIndex = 0; firstIndex < nodes.length; firstIndex += 1) {
      const firstNode = nodes[firstIndex];
      for (let secondIndex = firstIndex + 1; secondIndex < nodes.length; secondIndex += 1) {
        const secondNode = nodes[secondIndex];
        const deltaX = firstNode.x - secondNode.x;
        const deltaY = firstNode.y - secondNode.y;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const connectionLimit = mobile.matches ? 125 : 155;

        if (distance > connectionLimit) continue;

        const strength = (1 - distance / connectionLimit) * 0.14;
        context.strokeStyle = `rgba(94, 234, 212, ${strength})`;
        context.lineWidth = 0.65;
        context.beginPath();
        context.moveTo(firstNode.x, firstNode.y);
        context.lineTo(secondNode.x, secondNode.y);
        context.stroke();

        if (!reduceMotion && (firstIndex + secondIndex) % 11 === 0) {
          const pulsePosition = (time / 9000 + firstIndex * 0.07) % 1;
          const pulseX = firstNode.x + (secondNode.x - firstNode.x) * pulsePosition;
          const pulseY = firstNode.y + (secondNode.y - firstNode.y) * pulsePosition;
          context.fillStyle = 'rgba(94, 234, 212, 0.32)';
          context.beginPath();
          context.arc(pulseX, pulseY, 1.2, 0, Math.PI * 2);
          context.fill();
        }
      }
    }

    nodes.forEach((node) => {
      context.fillStyle = node.glow ? 'rgba(94, 234, 212, 0.62)' : 'rgba(94, 234, 212, 0.34)';
      context.beginPath();
      context.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      context.fill();
    });
  };

  const animate = (time) => {
    draw(time);
    animationFrame = requestAnimationFrame(animate);
  };

  const stopWhenHidden = () => {
    if (document.hidden) {
      cancelAnimationFrame(animationFrame);
    } else if (!reduceMotion) {
      animationFrame = requestAnimationFrame(animate);
    }
  };

  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', stopWhenHidden);

  if (!reduceMotion) {
    animationFrame = requestAnimationFrame(animate);
  }
};

const skills = [
  { category: 'Programming', items: ['Java', 'Python', 'C/C++'] },
  { category: 'Web Development', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { category: 'AI / ML', items: ['Python', 'TensorFlow', 'Machine Learning', 'Computer Vision', 'Generative AI'] },
  { category: 'Cyber Security', items: ['Currently Learning: Cyber Security Fundamentals', 'Networking Fundamentals', 'Security Concepts'] },
  { category: 'Data Structures', items: ['Data Structures', 'Algorithms', 'Problem Solving'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Google Colab'] }
];

const projects = [
  {
    name: 'Auralis',
    description: 'AI-driven digital twin-based virtual personal assistant concept focused on intelligent assistance and practical user engagement.',
    problem: 'Creating a more context-aware assistant experience that helps users manage tasks, queries, and digital interactions more naturally.',
    technologies: ['AI/ML', 'Python', 'Web Technologies'],
    category: 'AI/ML',
    github: 'https://github.com/arpit356',
    demo: '#',
    accent: 'linear-gradient(135deg, rgba(94,234,212,0.18), rgba(59,130,246,0.14))'
  },
  {
    name: 'Handwritten Digit Recognition',
    description: 'Machine learning project focused on image-based classification and pattern recognition using standard datasets.',
    problem: 'Developing a reliable model to interpret and classify digits from image input.',
    technologies: ['Python', 'TensorFlow', 'Machine Learning'],
    category: 'AI/ML',
    github: 'https://github.com/arpit356',
    demo: '#',
    accent: 'linear-gradient(135deg, rgba(96,165,250,0.18), rgba(45,212,191,0.14))'
  },
  {
    name: 'Portfolio Redesign',
    description: 'A modern, recruiter-friendly personal portfolio built with a premium UI and structured content layout.',
    problem: 'Reframing personal branding into a clean, professional developer portfolio that highlights technical interests and projects.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    category: 'Web Development',
    github: 'https://github.com/arpit356',
    demo: '#',
    accent: 'linear-gradient(135deg, rgba(168,85,247,0.18), rgba(59,130,246,0.12))'
  },
];

const certificates = [
  {
    title: 'Machine Learning Using Python',
    issuer: 'Simplilearn SkillUp',
    date: '14 January 2026',
    image: 'assets/certificates/certificate-4.png',
    url: '#',
    skills: ['Python', 'AI/ML'],
    description: 'Certificate of completion for machine learning using Python.'
  },
  {
    title: 'Ethical Hacking 101: Beginners Guide',
    issuer: 'Simplilearn SkillUp',
    date: '14 March 2026',
    image: 'assets/certificates/cerificate-5.png',
    url: '#',
    skills: ['Ethical Hacking', 'Cyber Security'],
    description: 'Certificate of completion for an introductory ethical hacking course.'
  },
  {
    title: 'Artificial Intelligence Beginners Guide',
    issuer: 'Simplilearn SkillUp',
    date: '14 January 2026',
    image: 'assets/certificates/certificate-6.png',
    url: '#',
    skills: ['Artificial Intelligence', 'Fundamentals'],
    description: 'Certificate of completion for an introductory artificial intelligence course.'
  },
  {
    title: '1-Day AI Agent Hackathon Achievement',
    issuer: 'VighnoTech',
    date: '2025',
    image: 'assets/certificates/certificate-2.jpeg',
    url: '#',
    skills: ['AI Agents', 'Hackathon'],
    description: 'Achievement certificate recognizing outstanding performance and innovation as the winner of a 1-Day AI Agent Hackathon.'
  },
  {
    title: 'VighnoSpark 2025 Participation',
    issuer: 'VighnoTech',
    date: '2025',
    image: 'assets/certificates/certificate-1.jpeg',
    url: '#',
    skills: ['Participation', 'Innovation'],
    description: 'Certificate of participation recognizing contribution and performance in VighnoSpark 2025.'
  },
  {
    title: 'Artificial Intelligence and Machine Learning',
    issuer: 'VighnoTech',
    date: '2025',
    image: 'assets/certificates/certificate-3.png',
    url: '#',
    skills: ['Artificial Intelligence', 'Machine Learning'],
    description: 'Certificate recognizing successful completion of training in artificial intelligence and machine learning.'
  }
];

const experiences = [
  {
    organization: 'Technical / Academic Experience',
    role: 'Student Developer & Learner',
    duration: 'Current',
    description: 'Building personal projects and learning through practical application in software development, AI/ML, and cybersecurity.',
    technologies: ['Java', 'Python', 'JavaScript', 'AI/ML', 'Cyber Security']
  }
];

const educationTimeline = [
  {
    type: 'Current',
    title: 'B.E. — Computer Science and Engineering (Cyber Security)',
    institution: 'Thakur College of Engineering and Technology',
    detail: 'Currently Pursuing',
    accent: 'accent'
  },
  {
    type: 'Previous',
    title: 'Diploma in Computer Engineering',
    institution: 'Thakur Polytechnic',
    detail: 'Completed',
    accent: 'secondary'
  }
];

const achievements = [
  'Focused on software development, cybersecurity, and AI/ML learning.',
  'Building practical technical projects with emphasis on problem solving and real-world applications.',
  'Continuously expanding skills in data structures, algorithms, and modern web technologies.'
];

const populateSkills = () => {
  const skillsGrid = document.getElementById('skills-grid');
  if (!skillsGrid) return;

  skillsGrid.innerHTML = skills
    .map(
      (skillGroup) => `
        <article class="skill-card reveal">
          <h3>${skillGroup.category}</h3>
          <ul>
            ${skillGroup.items.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </article>
      `
    )
    .join('');
};

const populateProjects = () => {
  const projectsGrid = document.getElementById('projects-grid');
  if (!projectsGrid) return;

  projectsGrid.innerHTML = projects
    .map(
      (project) => `
        <article class="project-card reveal">
          <div class="project-thumb" style="background:${project.accent};">
            <span>${project.category}</span>
          </div>
          <div class="project-content">
            <div class="project-header">
              <h3>${project.name}</h3>
            </div>
            <p>${project.description}</p>
            <p class="project-problem"><strong>Problem:</strong> ${project.problem}</p>
            <div class="tag-list">
              ${project.technologies.map((tech) => `<span>${tech}</span>`).join('')}
            </div>
            <div class="project-links">
              <a href="${project.github}" target="_blank" rel="noreferrer">GitHub</a>
              <a href="${project.demo}" target="_blank" rel="noreferrer">Live Demo</a>
            </div>
          </div>
        </article>
      `
    )
    .join('');
};

const populateCertificates = () => {
  const certificatesGrid = document.getElementById('certificates-grid');
  if (!certificatesGrid) return;

  const doubledCertificates = [...certificates, ...certificates];

  certificatesGrid.innerHTML = `
    <div class="certificate-marquee" data-direction="left">
      <div class="certificate-track">
        ${doubledCertificates
          .map(
            (cert) => `
              <article class="certificate-card reveal">
                <div class="certificate-image-wrap">
                  <img class="certificate-image" src="${cert.image}" alt="${cert.title}" loading="lazy" />
                </div>
                <div class="certificate-body">
                  <h3>${cert.title}</h3>
                  <p class="certificate-description">${cert.description}</p>
                  <p><strong>Issued by:</strong> ${cert.issuer}</p>
                  <p><strong>Date:</strong> ${cert.date}</p>
                  <div class="tag-list">
                    ${cert.skills.map((skill) => `<span>${skill}</span>`).join('')}
                  </div>
                  <a href="${cert.url}" class="inline-link" target="_blank" rel="noreferrer">View Certificate</a>
                </div>
              </article>
            `
          )
          .join('')}
      </div>
    </div>
  `;

  const marquee = document.querySelector('.certificate-marquee');
  const buttons = document.querySelectorAll('.marquee-toggle');

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const direction = button.dataset.direction;
      if (!marquee) return;

      marquee.dataset.direction = direction;
      buttons.forEach((btn) => btn.classList.toggle('is-active', btn === button));
    });
  });
};

const populateTimeline = () => {
  const experienceContainer = document.getElementById('experience-timeline');
  if (experienceContainer) {
    experienceContainer.innerHTML = experiences
      .map(
        (item) => `
          <article class="timeline-item reveal">
            <div class="timeline-dot"></div>
            <div class="timeline-card">
              <div class="timeline-meta">
                <span>${item.organization}</span>
                <span>${item.duration}</span>
              </div>
              <h3>${item.role}</h3>
              <p>${item.description}</p>
              <div class="tag-list">
                ${item.technologies.map((tech) => `<span>${tech}</span>`).join('')}
              </div>
            </div>
          </article>
        `
      )
      .join('');
  }

  const educationContainer = document.getElementById('education-timeline');
  if (educationContainer) {
    educationContainer.innerHTML = educationTimeline
      .map(
        (item) => `
          <article class="timeline-item reveal ${item.accent}">
            <div class="timeline-dot"></div>
            <div class="timeline-card">
              <div class="timeline-meta">
                <span>${item.type}</span>
              </div>
              <h3>${item.title}</h3>
              <p>${item.institution}</p>
              <strong>${item.detail}</strong>
            </div>
          </article>
        `
      )
      .join('');
  }
};

const populateAchievements = () => {
  const achievementsGrid = document.getElementById('achievements-grid');
  if (!achievementsGrid) return;

  achievementsGrid.innerHTML = achievements
    .map(
      (item) => `
        <article class="achievement-card reveal">
          <i class="fas fa-award"></i>
          <p>${item}</p>
        </article>
      `
    )
    .join('');
};

const setupNav = () => {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
};

const setupRevealAnimations = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
};

const setupHeaderScroll = () => {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  onScroll();
  window.addEventListener('scroll', onScroll);
};

const setupActiveNav = () => {
  const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
  const sections = document.querySelectorAll('main section[id]');

  const activateLink = () => {
    let currentId = 'top';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 140;
      if (window.scrollY >= sectionTop) {
        currentId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${currentId}`;
      link.classList.toggle('active', isActive);
    });
  };

  activateLink();
  window.addEventListener('scroll', activateLink);
};

const setupContactForm = () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

    window.location.href = `mailto:${portfolioConfig.email}?subject=${subject}&body=${body}`;
  });
};

document.addEventListener('DOMContentLoaded', () => {
  setupNetworkBackground();
  populateSkills();
  populateProjects();
  populateCertificates();
  populateTimeline();
  populateAchievements();
  setupNav();
  setupRevealAnimations();
  setupHeaderScroll();
  setupActiveNav();
  setupContactForm();
});
