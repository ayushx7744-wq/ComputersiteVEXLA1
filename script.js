// =====================================================
// VEXLA INDIA — demo website behaviors
// =====================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- Highlight active nav link on scroll ---------- */
  const navLinks = Array.from(mainNav.querySelectorAll('.nav-link'));
  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const highlightNav = () => {
    const scrollPos = window.scrollY + 120;
    let currentIndex = 0;
    sections.forEach((sec, i) => {
      if (sec.offsetTop <= scrollPos) currentIndex = i;
    });
    navLinks.forEach(l => l.classList.remove('active'));
    navLinks[currentIndex].classList.add('active');
  };
  window.addEventListener('scroll', highlightNav);
  highlightNav();

  /* ---------- Demo-only buttons ---------- */
  const demoAlert = (msg) => alert(msg);

  document.getElementById('loginBtn').addEventListener('click', () => {
    demoAlert('Login / Admission portal — coming soon in the full version of this website.');
  });

  document.getElementById('certBtn').addEventListener('click', () => {
    demoAlert('This is a demo button — not functional yet.');
  });

  document.querySelectorAll('.exam-card .btn').forEach(btn => {
    btn.addEventListener('click', () => {
      demoAlert('Registration is not active in this demo. This button will connect to the real form later.');
    });
  });

  /* ---------- Contact form (demo submit, no backend) ---------- */
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formNote.textContent = 'Thanks! This is a demo form — in the live site this will send your enquiry to Vexla India.';
    contactForm.reset();
  });

  /* ---------- Scroll reveal ---------- */
  const revealTargets = document.querySelectorAll(
    '.stat-card, .faculty-card, .course-card, .exam-card, .testimonial-card, .about-copy, .faculty-wrap'
  );
  revealTargets.forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealTargets.forEach(el => io.observe(el));

  /* ---------- Course data + rendering ---------- */
  const courses = [
    {
      name: 'CCC',
      full: 'Course on Computer Concepts',
      duration: '3 Months',
      fees: '₹1,500',
      eligibility: '8th Pass',
      syllabus: ['Computer Fundamentals', 'MS Office (Word, Excel, PowerPoint)', 'Internet &amp; Email', 'Digital Payments &amp; Online Services'],
      career: ['Mandatory for many Govt. jobs', 'Data Entry Operator', 'Office Assistant']
    },
    {
      name: 'ADCA',
      full: 'Advanced Diploma in Computer Applications',
      duration: '6 Months',
      fees: '₹4,500',
      eligibility: '10th Pass',
      syllabus: ['Computer Fundamentals', 'MS Office Suite', 'Tally Basics', 'Internet &amp; DTP Basics'],
      career: ['Computer Operator', 'Office Executive', 'Data Entry Operator']
    },
    {
      name: 'DCA',
      full: 'Diploma in Computer Applications',
      duration: '3 Months',
      fees: '₹2,500',
      eligibility: '10th Pass',
      syllabus: ['Computer Basics', 'MS Office', 'Internet Basics', 'Typing Practice'],
      career: ['Junior Computer Operator', 'Clerk / Office Support Roles']
    },
    {
      name: 'PGDCA',
      full: 'Post Graduate Diploma in Computer Applications',
      duration: '12 Months',
      fees: '₹8,000',
      eligibility: 'Graduate',
      syllabus: ['Programming (C / C++)', 'Database Management (DBMS)', 'Web Design Basics', 'MS Office &amp; IT Tools'],
      career: ['Software Assistant', 'IT Executive', 'Junior Web Developer']
    },
    {
      name: 'Tally + GST',
      full: 'Tally Prime with GST',
      duration: '2 Months',
      fees: '₹3,000',
      eligibility: '10th Pass',
      syllabus: ['Tally Prime', 'GST Filing &amp; Returns', 'Inventory Management', 'Payroll Basics'],
      career: ['Accounts Assistant', 'Billing Executive', 'GST Practitioner Assistant']
    },
    {
      name: 'Typing',
      full: 'Typing (Hindi &amp; English)',
      duration: '3 Months',
      fees: '₹1,500',
      eligibility: '8th Pass',
      syllabus: ['Hindi Typing (Kruti Dev / Mangal)', 'English Typing', 'Speed &amp; Accuracy Practice'],
      career: ['Typist', 'Data Entry Operator', 'Govt. exam typing test preparation']
    },
    {
      name: 'O Level',
      full: 'O Level (NIELIT)',
      duration: '12 Months',
      fees: '₹9,500',
      eligibility: '12th Pass',
      syllabus: ['IT Tools &amp; Business Systems', 'Programming Fundamentals', 'Web Designing', 'Digital Financial Tools'],
      career: ['Govt.-recognized IT certification', 'Software / IT support jobs']
    },
    {
      name: 'A Level',
      full: 'A Level (NIELIT)',
      duration: '12 Months',
      fees: '₹15,000',
      eligibility: 'O Level Pass',
      syllabus: ['Advanced Programming', 'Networking Concepts', 'Web Technologies', 'Project Work'],
      career: ['IT Professional', 'Software Developer', 'Network Support Engineer']
    },
    {
      name: 'BCC',
      full: 'Basic Computer Course',
      duration: '2 Months',
      fees: '₹1,200',
      eligibility: '5th Pass',
      syllabus: ['Computer Basics', 'Introduction to MS Office', 'Internet Basics'],
      career: ['Foundation for further computer courses', 'Basic office support roles']
    }
  ];

  const grid = document.getElementById('courseGrid');
  const listItems = (arr) => arr.map(i => `<li>${i}</li>`).join('');

  grid.innerHTML = courses.map((c, i) => `
    <article class="course-card" data-index="${i}">
      <div class="course-top">
        <div>
          <h3>${c.name}</h3>
          <p style="margin:0;font-size:.8rem;">${c.full}</p>
        </div>
      </div>
      <div class="course-meta">
        <span>⏱ ${c.duration}</span>
        <span>💰 ${c.fees}</span>
      </div>
      <button class="course-toggle" type="button" aria-expanded="false">
        View Details <span class="chev">▾</span>
      </button>
      <div class="course-details">
        <h5>Syllabus</h5>
        <ul>${listItems(c.syllabus)}</ul>
        <h5>Eligibility</h5>
        <p>${c.eligibility}</p>
        <h5>Career Opportunities</h5>
        <ul>${listItems(c.career)}</ul>
        <button class="btn btn-primary course-admission" type="button" title="Demo only">Admission Enquiry</button>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.course-card').forEach(card => {
    const toggle = card.querySelector('.course-toggle');
    toggle.addEventListener('click', () => {
      const isOpen = card.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen);
      toggle.innerHTML = isOpen ? 'Hide Details <span class="chev">▾</span>' : 'View Details <span class="chev">▾</span>';
    });
    card.querySelector('.course-admission').addEventListener('click', () => {
      demoAlert('This will jump to the enquiry form in the live version. For now, please use the Contact section below.');
    });
  });

  grid.querySelectorAll('.course-card').forEach(el => {
    el.classList.add('reveal');
    io.observe(el);
  });

});
