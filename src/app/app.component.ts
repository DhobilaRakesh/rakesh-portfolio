import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, QueryList, ViewChild, ViewChildren } from '@angular/core';

interface SocialLink {
  label: string;
  icon: string;
  url: string;
}

interface NavLink {
  id: string;
  label: string;
}

interface SkillGroup {
  title: string;
  items: string[];
}

interface Project {
  title: string;
  subtitle: string;
  image?: string;
  role: string;
  points: string[];
  tech: string[];
  expanded?: boolean;
}

interface Experience {
  role: string;
  company: string;
  period: string;
  points: string[];
}

interface Education {
  degree: string;
  university: string;
  year: string;
  score: string;
}

interface Language {
  name: string;
  level: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  profile = {
    name: 'Rakesh Dhobila',
    role: 'Angular Developer | MEAN Stack Developer | Healthcare IT',
    location: 'Hyderabad, India',
    email: 'rakeshdhobila006@gmail.com',
    website: 'https://lnkd.in/ghK3yN3Q',
    phone: '+91 8639822946',
    whatsapp: 'https://wa.me/918639822946',
    photo: 'assets/rakesh-photo.jpg',
    resume: 'assets/Resume.pdf',
    coverLetter: 'assets/Cover_Letter.pdf'
  };

  navLinks: NavLink[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  activeSection = 'home';
  navOpen = false;
  scrollProgress = 0;
  showBackToTop = false;

  /** Mobile "scroll for more" hint — pinned to the viewport, not the hero, so it's
   *  visible immediately no matter how tall the hero renders on a given phone.
   *  Two conditions gate it: the page must actually be taller than the viewport
   *  (`hasMoreContent`), and the hero must not yet be mostly scrolled out of view
   *  (`heroScrollCueDismissed`, driven by an IntersectionObserver below). */
  showScrollCue = false;
  heroScrollCueDismissed = false;
  private hasMoreContent = false;
  private heroObserver?: IntersectionObserver;

  socialLinks: SocialLink[] = [
    { label: 'LinkedIn', icon: 'in', url: 'https://www.linkedin.com/in/rakesh-dhobila-a34523222/' },
    { label: 'GitHub', icon: 'GH', url: 'https://github.com/DhobilaRakesh' },
    { label: 'Email', icon: '✉', url: 'mailto:rakeshdhobila006@gmail.com' }
  ];

  /** Lines rendered inside the hero "code editor" panel — the page's signature element. */
  terminalLines = [
    { key: 'const', text: "developer.name = 'Rakesh Dhobila';" },
    { key: 'const', text: "developer.stack = ['Angular', 'TypeScript', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'];" },
    { key: 'const', text: 'developer.experience = "3.7 years";' },
    { key: 'fn', text: 'developer.buildSomethingGreat();' }
  ];

  techIcons = ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'RxJS', 'HTML5', 'SCSS', 'JavaScript', 'REST APIs'];

  summaryPoints = [
    'Angular Developer and MEAN Stack Developer with 3.7 years of experience in Healthcare IT, building enterprise healthcare applications.',
    'Hands-on expertise in Angular, TypeScript, RxJS, Reactive Forms, Route Guards, Angular Material, PrimeNG, Bootstrap, REST API integration and JWT authentication.',
    "Primary front-end developer across multiple modules of India's Ayushman Bharat Digital Mission (ABDM), including ABHA, HFR, HPR, NHCX and EMR.",
    'Experienced in developing backend APIs with Node.js, Express.js, MongoDB and Mongoose and delivering production-ready features in Agile teams.'
  ];

  skills: SkillGroup[] = [
    {
      title: 'Frontend',
      items: ['Angular', 'TypeScript', 'JavaScript (ES6+)', 'RxJS', 'Reactive Forms', 'Route Guards', 'Reusable Components', 'HTML5', 'CSS3', 'SCSS', 'Responsive Web Design']
    },
    { title: 'UI Libraries', items: ['Angular Material', 'PrimeNG', 'Bootstrap'] },
    { title: 'Backend & Database', items: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST API Development'] },
    { title: 'APIs & Security', items: ['REST APIs', 'API Integration', 'JWT Authentication', 'Swagger', 'Postman'] },
    { title: 'Tools & Practices', items: ['Git', 'GitHub', 'CI/CD', 'VS Code', 'Code Reviews', 'Unit Testing', 'Debugging', 'Production Deployments'] }
  ];

  achievements = [
    'Contributed to an NHA/ABDM-certified ABHA digital healthcare solution used under a national government initiative.',
    'Delivered Angular functionality across ABDM modules including ABHA, HFR, HPR, NHCX and EMR.'
  ];

  education: Education[] = [
    { degree: 'M.Sc. in Computer Science', university: 'University College of Science, Satavahana University', year: '2020', score: '72%' },
    { degree: 'B.Sc. in Mathematics, Physics and Computer Science', university: 'Chanakya Degree and PG College, Satavahana University', year: '2018', score: '60%' }
  ];

  languages: Language[] = [
    { name: 'English', level: 'Professional' },
    { name: 'Telugu', level: 'Native' },
    { name: 'Hindi', level: 'Working Proficiency' }
  ];

  projects: Project[] = [
    {
      title: 'ABHA - Ayushman Bharat Health Account (M1, M2, M3)',
      subtitle: 'NHA / ABDM',
      role: 'MEAN Stack Developer',
      image: 'assets/Suv_Technosoft.png',
      points: [
        'Delivered three milestone releases (M1, M2, M3) for the ABHA module under the national ABDM initiative.',
        'Built Angular workflows for health account creation, linking and management, with responsive interfaces following NHA design guidelines.',
        'Developed Node.js and Express.js REST APIs with MongoDB to support these workflows.',
        'Contributed to an NHA/ABDM-certified ABHA solution in collaboration with backend and QA teams.'
      ],
      tech: ['Angular', 'TypeScript', 'RxJS', 'Node.js', 'Express.js', 'MongoDB', 'Angular Material', 'Bootstrap', 'REST APIs']
    },
    {
      title: 'HFR & HPR - Health Facility / Health Professional Registry',
      subtitle: 'NHA / ABDM',
      role: 'MEAN Stack Developer',
      image: 'assets/HPR_HFR.png',
      points: [
        'Developed Health Facility Registry modules for hospital and clinic registration and Health Professional Registry screens for professional onboarding.',
        'Implemented dynamic forms, validation rules and multi-step workflows using Angular Reactive Forms.',
        'Developed Node.js and Express.js REST APIs with MongoDB for registration and onboarding.'
      ],
      tech: ['Angular', 'TypeScript', 'Reactive Forms', 'Node.js', 'Express.js', 'MongoDB', 'Angular Material', 'REST APIs']
    },
    {
      title: 'NHCX - National Health Claims Exchange',
      subtitle: 'NHA / ABDM',
      role: 'MEAN Stack Developer (API Integration)',
      image: 'assets/NHCX.jpeg',
      points: [
        'Integrated NHCX APIs for health insurance claim submission, adjudication and status tracking within Angular applications.',
        'Developed Angular and Node.js service layers to process FHIR-based payloads.',
        'Performed end-to-end testing of claims workflows across multiple insurance payer integrations.'
      ],
      tech: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'FHIR', 'REST APIs']
    },
    {
      title: 'EMR - Electronic Medical Records',
      subtitle: 'Inpatient and Outpatient',
      role: 'Angular Developer',
      image: 'assets/SoftHealth_EMR.png',
      points: [
        'Developed Angular modules for inpatient and outpatient electronic medical record workflows.',
        'Built features for patient registration, appointment scheduling, clinical notes, prescriptions and discharge summaries.',
        'Applied reusable component architecture and Angular best practices to support maintainable applications.'
      ],
      tech: ['Angular', 'TypeScript', 'RxJS', 'Angular Material', 'PrimeNG', 'REST APIs']
    }
  ];

  experiences: Experience[] = [
    {
      role: 'Angular Developer / MEAN Stack Developer',
      company: 'Suvarna Technosoft Pvt Ltd (SoftHealth India Pvt Ltd.) | Hyderabad, India | Healthcare IT',
      period: 'May 2023 - Dec 2026',
      points: [
        'Serve as the primary front-end developer for large-scale Angular applications supporting multiple modules of the national Ayushman Bharat Digital Mission (ABDM).',
        'Develop reusable Angular components, Reactive Forms, Route Guards and responsive user interfaces using Angular Material, PrimeNG, Bootstrap, HTML5, CSS3 and SCSS.',
        'Integrate REST APIs and NHCX FHIR-based APIs across Angular and Node.js applications to support reliable front-end and back-end data exchange.',
        'Build backend APIs with Node.js, Express.js, MongoDB and Mongoose to deliver application features end to end.',
        'Implement JWT-based authentication and state-driven UI patterns for secure, maintainable applications.',
        'Contribute to Agile/Scrum ceremonies, code reviews, debugging, unit testing and production deployments.',
        'Collaborate with QA, backend and business teams to deliver production-ready healthcare applications.'
      ]
    }
  ];

  currentYear = new Date().getFullYear();

  @ViewChildren('revealEl') revealElements!: QueryList<ElementRef<HTMLElement>>;
  @ViewChild('heroSection') heroSection?: ElementRef<HTMLElement>;
  private observer?: IntersectionObserver;

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -60px 0px' }
    );

    this.revealElements.forEach((el) => this.observer?.observe(el.nativeElement));

    // Only offer the scroll hint when there's genuinely more page below the fold.
    this.evaluateHasMoreContent();
    // Re-check after fonts/images settle, since layout can shift the page height.
    setTimeout(() => this.evaluateHasMoreContent(), 400);

    if (this.heroSection) {
      this.heroObserver = new IntersectionObserver(
        ([entry]) => {
          // Once the hero is less than ~35% visible, the user has scrolled far
          // enough to have found the next section — retire the hint for good.
          if (entry.intersectionRatio < 0.35) {
            this.heroScrollCueDismissed = true;
            this.updateScrollCueVisibility();
            this.heroObserver?.disconnect();
          }
        },
        { threshold: [0, 0.1, 0.2, 0.35, 0.5, 0.75, 1] }
      );
      this.heroObserver.observe(this.heroSection.nativeElement);
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.heroObserver?.disconnect();
  }

  toggleNav(): void {
    this.navOpen = !this.navOpen;
  }

  closeNav(): void {
    this.navOpen = false;
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /** Tapping the hint jumps straight to the next section and retires the hint. */
  dismissScrollCue(): void {
    this.heroScrollCueDismissed = true;
    this.updateScrollCueVisibility();
    this.heroObserver?.disconnect();
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  private evaluateHasMoreContent(): void {
    const doc = document.documentElement;
    this.hasMoreContent = doc.scrollHeight > window.innerHeight + 120;
    this.updateScrollCueVisibility();
  }

  private updateScrollCueVisibility(): void {
    this.showScrollCue = this.hasMoreContent && !this.heroScrollCueDismissed;
  }

  @HostListener('window:resize')
  onResize(): void {
    this.evaluateHasMoreContent();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const doc = document.documentElement;
    const scrollTop = window.scrollY;
    const height = doc.scrollHeight - doc.clientHeight;
    this.scrollProgress = height > 0 ? Math.min(100, (scrollTop / height) * 100) : 0;
    this.showBackToTop = scrollTop > 480;

    let current = this.navLinks[0].id;
    let closestTop = -Infinity;
    for (const link of this.navLinks) {
      const top = document.getElementById(link.id)?.getBoundingClientRect().top;
      if (top !== undefined && top <= 140 && top > closestTop) {
        current = link.id;
        closestTop = top;
      }
    }
    this.activeSection = current;
  }
}
