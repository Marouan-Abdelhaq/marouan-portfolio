import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Globe,
  Menu,
  X,
  Download,
} from "lucide-react";

type Language = "EN" | "FR";

const content = {
  EN: {
    availability: "Available for opportunities",
    greeting: "HELLO, I'M",
    role: "Full-Stack Developer",
    description:
      "I build modern web applications and explore the intersection of software development, AI and data.",
    projectsCta: "Explore my work",
    contact: "Let's talk",
    location: "Based in Morocco",
    scroll: "SCROLL TO EXPLORE",
    // Inside EN
    about: {
      eyebrow: "GET TO KNOW ME",
      title: "Building ideas into digital experiences.",
      description:
        "I'm a software engineering student at 1337 / École 42 with a Bachelor's degree in Computer Science and Artificial Intelligence. My journey combines web development, systems programming and AI. I enjoy building useful applications and solving real-world problems.",
      educationTitle: "Education",
      experienceTitle: "Professional Experience",
      education: [
        {
          period: "Ongoing",
          degree: "Software Engineering",
          school: "1337 / École 42 · Rabat, Morocco",
          detail: "C/C++, Linux, Networking, Docker and Systems Programming.",
        },
        {
          period: "Graduated",
          degree: "Bachelor's Degree in Computer Science & AI (SIIA)",
          school:
            "Faculté Polydisciplinaire de Khouribga · Sultan Moulay Slimane University",
        },
        {
          period: "2022 – 2024",
          degree: "BTS — Multimedia & Web Design",
          school: "Lycée Technique · Chichaoua",
        },
      ],
      experience: [
        {
          period: "June – July 2024",
          role: "Full-Stack Developer Intern",
          company: "Association Sportive Al Nahda · Chichaoua",
          details: [
            "Developed a dynamic website for news, events, teams and sponsors.",
            "Built a PHP and MySQL/MariaDB backend with a secure admin dashboard.",
          ],
        },
        {
          period: "June – July 2023",
          role: "Front-End Developer Intern",
          company: "TECH MY TEAM · Marrakech",
          details: [
            "Developed responsive interfaces for an e-commerce platform.",
            "Worked with HTML, CSS, Bootstrap and JavaScript.",
          ],
        },
      ],
    },
    skills: {
      eyebrow: "MY TECHNICAL TOOLKIT",
      title: "Skills & Technologies",
      description:
        "Technologies and tools I use to build software, develop web applications and explore intelligent systems.",
      categories: [
        {
          number: "01",
          title: "Systems & Programming",
          subtitle: "Software engineering foundations",
          items: [
            "C",
            "C++",
            "Linux",
            "Unix",
            "TCP/IP",
            "Sockets",
            "Threads",
            "Mutexes",
            "OOP",
            "STL",
          ],
        },
        {
          number: "02",
          title: "Web Development",
          subtitle: "Frontend & Backend",
          items: [
            "HTML",
            "CSS",
            "JavaScript",
            "PHP",
            "React",
            "Next.js",
            "Node.js",
            "Tailwind CSS",
            "Bootstrap",
          ],
        },
        {
          number: "03",
          title: "Data & Artificial Intelligence",
          subtitle: "Machine learning & deep learning",
          items: [
            "Python",
            "NumPy",
            "Pandas",
            "Scikit-learn",
            "TensorFlow",
            "Machine Learning",
            "Deep Learning",
            "NLP",
          ],
        },
        {
          number: "04",
          title: "Databases",
          subtitle: "Relational & NoSQL",
          items: [
            "MySQL",
            "PostgreSQL",
            "MongoDB",
            "Cassandra",
            "SQL",
            "NoSQL",
          ],
        },
        {
          number: "05",
          title: "Tools & Environment",
          subtitle: "Development workflow",
          items: ["Git", "GitHub", "Docker", "Makefile", "Valgrind", "LLDB"],
        },
      ],
    },
    projects: {
      eyebrow: "SELECTED WORK",
      title: "Projects that bring ideas to life.",
      description:
        "A selection of projects where I apply software engineering, web development and data science to solve real problems.",
      items: [
        {
          number: "01",
          visual: "TRANSCENDENCE",
          category: "FULL-STACK · MULTIPLAYER",
          title: "Transcendence",
          description:
            "A multiplayer gaming platform developed as a team project. My contribution focuses on room management, player presence and real-time room events.",
          stack: [
            "React",
            "TypeScript",
            "NestJS",
            "PostgreSQL",
            "Prisma",
            "Socket.IO",
            "Docker",
          ],
          github: "https://github.com/TSUKI-111/transcendence-spygame",
        },
        {
          number: "02",
          visual: "INVOICE SYSTEM",
          category: "WEB DEVELOPMENT · SAAS",
          title: "Invoice App",
          description:
            "An invoice management application built around a modern web stack, with Supabase supporting its data layer.",
          stack: ["Next.js", "Tailwind CSS", "Supabase"],
          github: "",
        },
        {
          number: "03",
          visual: "VAEP FOOTBALL",
          category: "DATA SCIENCE · MACHINE LEARNING",
          title: "Football Performance Analysis",
          description:
            "Football performance analysis using StatsBomb data and Random Forest / SVM models, exploring xG, xT and VAEP metrics.",
          stack: [
            "Python",
            "StatsBomb",
            "Machine Learning",
            "Random Forest",
            "SVM",
          ],
          github: "https://github.com/yassinek7/projet_vaep",
        },
        {
          number: "04",
          visual: "AL NAHDA",
          category: "FULL-STACK · ASSOCIATION WEBSITE",
          title: "Association Al Nahda Website",
          description:
            "A dynamic website developed during my internship, featuring news, events, teams and sponsors, with a PHP and MySQL/MariaDB backend and a secure administration dashboard.",
          stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
          github: "https://github.com/kamalkhalid234/SITE-WEB-NAHDA-CLUBE",
        },
        {
          number: "05",
          visual: "AD ANALYTICS",
          category: "DATA ENGINEERING · NOSQL",
          title: "Cassandra Ads",
          description:
            "An advertising event data pipeline using a NoSQL database to handle metrics such as CTR and CPC.",
          stack: ["Python", "Cassandra", "NoSQL"],
          github: "",
        },
        {
          number: "06",
          visual: "IRC SERVER",
          category: "SYSTEMS PROGRAMMING · NETWORKING",
          title: "IRC",
          description:
            "A real-time Internet Relay Chat system developed in C, focusing on network communication, client-server architecture and IRC protocol implementation.",
          stack: ["C++", "TCP/IP", "Sockets", "Networking"],
          github: "https://github.com/Ni-haru/irc",
        },
        {
          number: "07",
          visual: "MINISHELL",
          category: "SYSTEMS PROGRAMMING · UNIX",
          title: "Minishell",
          description:
            "A Unix shell developed in C, reproducing core Bash behavior with command execution, pipes, redirections, environment variables and process management.",
          stack: ["C", "Unix", "Processes", "Pipes", "Redirections"],
          github: "https://github.com/HajarEssaoudi/Minishell",
        },
      ],
    },
    contactSection: {
      eyebrow: "GET IN TOUCH",
      title: "Let's build something meaningful together.",
      description:
        "Have a project in mind, an opportunity, or just want to connect? Feel free to reach out. I'm always open to meaningful conversations.",
      emailLabel: "EMAIL",
      locationLabel: "LOCATION",
      location: "Morocco",
      cta: "Send me an email",
      footer: "Designed & developed by Marouan Abdelhaq.",
      rights: "All rights reserved.",
    },
    cvLabel: "Download CV",
  },
  FR: {
    availability: "Ouvert aux opportunités",
    greeting: "BONJOUR, JE SUIS",
    role: "Développeur Full-Stack",
    description:
      "Je développe des applications web modernes et explore les possibilités entre développement logiciel, IA et data.",
    projectsCta: "Découvrir mes projets",
    contact: "Me contacter",
    location: "Basé au Maroc",
    scroll: "DÉFILER POUR EXPLORER",
    // Inside FR
    about: {
      eyebrow: "DÉCOUVREZ MON PARCOURS",
      title: "Transformer les idées en expériences numériques.",
      description:
        "Je suis étudiant en ingénierie logicielle à 1337 / École 42 et titulaire d'une licence en informatique et intelligence artificielle. Mon parcours combine le développement web, la programmation système et l'IA. J'aime créer des applications utiles et résoudre des problèmes concrets.",
      educationTitle: "Formation",
      experienceTitle: "Expérience professionnelle",
      education: [
        {
          period: "En cours",
          degree: "Ingénierie logicielle",
          school: "1337 / École 42 · Rabat, Maroc",
          detail: "C/C++, Linux, réseaux, Docker et programmation système.",
        },
        {
          period: "Diplôme obtenu",
          degree:
            "Licence en Sciences Informatiques et Intelligence Artificielle (SIIA)",
          school:
            "Faculté Polydisciplinaire de Khouribga · Université Sultan Moulay Slimane",
        },
        {
          period: "2022 – 2024",
          degree: "BTS — Multimédia et Conception Web",
          school: "Lycée Technique · Chichaoua",
        },
      ],
      experience: [
        {
          period: "Juin – Juillet 2024",
          role: "Stagiaire Développeur Full-Stack",
          company: "Association Sportive Al Nahda · Chichaoua",
          details: [
            "Développement d'un site web dynamique : actualités, événements, équipes et sponsors.",
            "Développement du backend PHP et MySQL/MariaDB avec un espace d'administration sécurisé.",
          ],
        },
        {
          period: "Juin – Juillet 2023",
          role: "Stagiaire Développeur Front-End",
          company: "TECH MY TEAM · Marrakech",
          details: [
            "Développement d'interfaces responsives pour une plateforme e-commerce.",
            "Utilisation de HTML, CSS, Bootstrap et JavaScript.",
          ],
        },
      ],
    },
    skills: {
      eyebrow: "MON ENVIRONNEMENT TECHNIQUE",
      title: "Compétences & Technologies",
      description:
        "Les technologies et outils que j'utilise pour développer des logiciels, créer des applications web et explorer les systèmes intelligents.",
      categories: [
        {
          number: "01",
          title: "Systèmes & Programmation",
          subtitle: "Fondamentaux de l'ingénierie logicielle",
          items: [
            "C",
            "C++",
            "Linux",
            "Unix",
            "TCP/IP",
            "Sockets",
            "Threads",
            "Mutexes",
            "POO",
            "STL",
          ],
        },
        {
          number: "02",
          title: "Développement Web",
          subtitle: "Frontend & Backend",
          items: [
            "HTML",
            "CSS",
            "JavaScript",
            "PHP",
            "React",
            "Next.js",
            "Node.js",
            "Tailwind CSS",
            "Bootstrap",
          ],
        },
        {
          number: "03",
          title: "Data & Intelligence Artificielle",
          subtitle: "Machine learning & deep learning",
          items: [
            "Python",
            "NumPy",
            "Pandas",
            "Scikit-learn",
            "TensorFlow",
            "Machine Learning",
            "Deep Learning",
            "NLP",
          ],
        },
        {
          number: "04",
          title: "Bases de données",
          subtitle: "Relationnelles & NoSQL",
          items: [
            "MySQL",
            "PostgreSQL",
            "MongoDB",
            "Cassandra",
            "SQL",
            "NoSQL",
          ],
        },
        {
          number: "05",
          title: "Outils & Environnement",
          subtitle: "Workflow de développement",
          items: ["Git", "GitHub", "Docker", "Makefile", "Valgrind", "LLDB"],
        },
      ],
    },
    projects: {
      eyebrow: "MES PROJETS",
      title: "Des projets qui donnent vie aux idées.",
      description:
        "Une sélection de projets dans lesquels j'applique l'ingénierie logicielle, le développement web et la data science pour résoudre des problèmes concrets.",
      items: [
        {
          number: "01",
          visual: "TRANSCENDENCE",
          category: "FULL-STACK · MULTIJOUEUR",
          title: "Transcendence",
          description:
            "Une plateforme de jeu multijoueur développée en équipe. Ma contribution porte sur la gestion des salons, la présence des joueurs et les événements en temps réel.",
          stack: [
            "React",
            "TypeScript",
            "NestJS",
            "PostgreSQL",
            "Prisma",
            "Socket.IO",
            "Docker",
          ],
          github: "https://github.com/TSUKI-111/transcendence-spygame",
        },
        {
          number: "02",
          visual: "INVOICE SYSTEM",
          category: "DÉVELOPPEMENT WEB · SAAS",
          title: "Invoice App",
          description:
            "Une application de gestion de factures basée sur une stack web moderne, avec Supabase pour la gestion des données.",
          stack: ["Next.js", "Tailwind CSS", "Supabase"],
          github: "",
        },
        {
          number: "03",
          visual: "VAEP FOOTBALL",
          category: "DATA SCIENCE · MACHINE LEARNING",
          title: "Analyse de performance footballistique",
          description:
            "Analyse de performances footballistiques à partir des données StatsBomb et de modèles Random Forest / SVM, autour des métriques xG, xT et VAEP.",
          stack: [
            "Python",
            "StatsBomb",
            "Machine Learning",
            "Random Forest",
            "SVM",
          ],
          github: "https://github.com/yassinek7/projet_vaep",
        },
        {
          number: "04",
          visual: "AL NAHDA",
          category: "FULL-STACK · SITE ASSOCIATIF",
          title: "Site Web Association Al Nahda",
          description:
            "Un site web dynamique développé durant mon stage, présentant les actualités, événements, équipes et sponsors, avec un backend PHP et MySQL/MariaDB et un espace d'administration sécurisé.",
          stack: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
          github: "https://github.com/kamalkhalid234/SITE-WEB-NAHDA-CLUBE",
        },
        {
          number: "05",
          visual: "AD ANALYTICS",
          category: "DATA ENGINEERING · NOSQL",
          title: "Cassandra Ads",
          description:
            "Un pipeline de données publicitaires utilisant une base NoSQL pour traiter des indicateurs tels que le CTR et le CPC.",
          stack: ["Python", "Cassandra", "NoSQL"],
          github: "",
        },
        {
          number: "06",
          visual: "IRC SERVER",
          category: "PROGRAMMATION SYSTÈME · RÉSEAUX",
          title: "IRC",
          description:
            "Un système de chat IRC en temps réel développé en C, axé sur la communication réseau, l'architecture client-serveur et l'implémentation du protocole IRC.",
          stack: ["C++", "TCP/IP", "Sockets", "Networking"],
          github: "https://github.com/Ni-haru/irc",
        },
        {
          number: "07",
          visual: "MINISHELL",
          category: "PROGRAMMATION SYSTÈME · UNIX",
          title: "Minishell",
          description:
            "Un shell Unix développé en C, reproduisant les fonctionnalités essentielles de Bash : exécution des commandes, pipes, redirections, variables d'environnement et gestion des processus.",
          stack: ["C", "Unix", "Processes", "Pipes", "Redirections"],
          github: "https://github.com/HajarEssaoudi/Minishell",
        },
      ],
    },
    contactSection: {
      eyebrow: "ENTRONS EN CONTACT",
      title: "Construisons quelque chose d'utile ensemble.",
      description:
        "Vous avez un projet, une opportunité ou souhaitez simplement échanger ? N'hésitez pas à me contacter. Je suis toujours ouvert aux échanges enrichissants.",
      emailLabel: "E-MAIL",
      locationLabel: "LOCALISATION",
      location: "Maroc",
      cta: "Envoyez-moi un e-mail",
      footer: "Conçu et développé par Marouan Abdelhaq.",
      rights: "Tous droits réservés.",
    },
    cvLabel: "Télécharger mon CV",
  },
};

function App() {
  const [language, setLanguage] = useState<Language>("EN");
  const t = content[language];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden pt-20">
      {/* Navigation */}

      <nav className="container-main fixed inset-x-0 top-0 z-50 flex h-20 items-center justify-between border-b border-white/10 bg-[#080a12]/90 px-6 backdrop-blur-xl">
        {/* Logo */}
        <a href="#" className="text-xl font-bold tracking-tight">
          M<span className="text-blue-500">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          <a
            href="#about"
            className="text-sm text-gray-400 transition hover:text-blue-400"
          >
            {language === "EN" ? "About" : "À propos"}
          </a>

          <a
            href="#skills"
            className="text-sm text-gray-400 transition hover:text-blue-400"
          >
            {language === "EN" ? "Skills" : "Compétences"}
          </a>

          <a
            href="#projects"
            className="text-sm text-gray-400 transition hover:text-blue-400"
          >
            {language === "EN" ? "Projects" : "Projets"}
          </a>

          <a
            href="#contact"
            className="text-sm text-gray-400 transition hover:text-blue-400"
          >
            Contact
          </a>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Language Switch */}
          <button
            onClick={() => setLanguage(language === "EN" ? "FR" : "EN")}
            className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs font-medium transition hover:border-blue-500 hover:text-blue-400"
            aria-label="Change language"
          >
            <Globe size={14} />
            {language}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex items-center justify-center rounded-lg border border-white/10 p-2 text-gray-300 transition hover:border-blue-500 hover:text-blue-400 md:hidden"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="absolute left-0 right-0 top-full border-b border-white/10 bg-[#0b0d14] p-5 shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-5">
              <a
                href="#about"
                onClick={() => setIsMenuOpen(false)}
                className="text-sm text-gray-300 transition hover:text-blue-400"
              >
                {language === "EN" ? "About" : "À propos"}
              </a>

              <a
                href="#skills"
                onClick={() => setIsMenuOpen(false)}
                className="text-sm text-gray-300 transition hover:text-blue-400"
              >
                {language === "EN" ? "Skills" : "Compétences"}
              </a>

              <a
                href="#projects"
                onClick={() => setIsMenuOpen(false)}
                className="text-sm text-gray-300 transition hover:text-blue-400"
              >
                {language === "EN" ? "Projects" : "Projets"}
              </a>

              <a
                href="#contact"
                onClick={() => setIsMenuOpen(false)}
                className="text-sm text-gray-300 transition hover:text-blue-400"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}

      {/* Hero */}
      <section className="container-main relative flex min-h-[calc(100vh-80px)] flex-col items-start justify-center py-14 pb-24 sm:py-20 lg:flex-row lg:items-center lg:py-20">
        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-full max-w-3xl"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2 text-xs text-blue-400">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            {t.availability}
          </div>

          <p className="mb-4 text-xs font-medium tracking-[0.3em] text-gray-400 sm:text-sm">
            {t.greeting}
          </p>

          <h1 className="text-5xl font-bold leading-[1.1] tracking-tight sm:text-7xl lg:text-8xl">
            Marouan
            <br />
            <span className="text-blue-500">Abdelhaq.</span>
          </h1>

          <h2 className="mt-6 text-xl font-medium text-gray-200 sm:mt-8 sm:text-2xl">
            {t.role}
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
            {t.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
            >
              {t.projectsCta}
              <ArrowUpRight size={17} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold transition hover:border-blue-500"
            >
              {t.contact}
              <Mail size={17} />
            </a>
          </div>

          <a
            href={language === "EN" ? "/cv-en.pdf" : "/cv-fr.pdf"}
            download
            className="mt-4 inline-flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/5 px-5 py-3 text-sm font-semibold text-blue-400 transition hover:border-blue-500 hover:bg-blue-500/10"
          >
            <Download size={17} />
            {t.cvLabel}
          </a>

          <div className="mt-10 flex flex-wrap items-center gap-5 sm:mt-12">
            <a
              href="https://github.com/Marouan-Abdelhaq"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-gray-400 transition hover:text-blue-400"
            >
              {/* Keep your existing GitHub SVG here */}
            </a>

            <a
              href="https://linkedin.com/in/marouan-abdelhaq-745529217"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 transition hover:text-blue-400"
            >
              {/* Keep your existing LinkedIn SVG here */}
            </a>

            <span className="h-5 w-px bg-white/15" />
            <span className="text-xs text-gray-500">{t.location}</span>
          </div>
        </motion.div>

        {/* Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="glow relative mx-auto mt-12 h-[320px] w-full max-w-[260px] overflow-hidden rounded-2xl border border-blue-500/20 bg-[#101827] sm:h-[380px] sm:max-w-[300px] lg:absolute lg:right-0 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2"
        >
          <img
            src="/profile2.webp"
            alt="Marouan Abdelhaq"
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Scroll Indicator */}
        <a
          href="#about"
          className="absolute bottom-5 left-0 flex items-center gap-3 text-[10px] tracking-[0.25em] text-gray-500 sm:bottom-8"
        >
          {t.scroll}
          <ArrowDown size={15} />
        </a>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="container-main scroll-mt-20 py-20 sm:py-28 lg:py-36"
      >
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 sm:mb-14"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-blue-400">
            {t.about.eyebrow}
          </p>

          <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {t.about.title}
          </h2>

          <div className="mt-6 h-1 w-16 rounded-full bg-blue-500" />
        </motion.div>

        {/* Introduction */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-3xl text-sm leading-8 text-gray-400 sm:mb-20 sm:text-base"
        >
          {t.about.description}
        </motion.p>

        {/* Education */}
        <div className="mb-20 sm:mb-24">
          <div className="mb-8 flex items-center justify-between gap-4 sm:mb-10">
            <h3 className="text-xl font-semibold sm:text-2xl">
              {t.about.educationTitle}
            </h3>
            <span className="text-xs font-medium tracking-widest text-gray-600">
              01 / 02
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.about.education.map((item, index) => (
              <motion.article
                key={item.degree}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-[#101827]/70 p-5 transition-colors duration-300 hover:border-blue-500/40 sm:p-7"
              >
                <div className="mb-7 flex items-center justify-between gap-3">
                  <span className="text-3xl font-bold text-blue-500">
                    0{index + 1}
                  </span>

                  <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-[10px] font-medium text-blue-400 sm:text-xs">
                    {item.period}
                  </span>
                </div>

                <h4 className="mb-3 text-base font-semibold leading-7 text-white sm:text-lg">
                  {item.degree}
                </h4>

                <p className="mb-4 text-sm leading-6 text-gray-400">
                  {item.school}
                </p>

                {item.detail && (
                  <p className="mt-auto border-t border-white/10 pt-4 text-xs leading-6 text-gray-500">
                    {item.detail}
                  </p>
                )}

                <div className="mt-5 h-[2px] w-0 rounded-full bg-blue-500 transition-all duration-500 group-hover:w-full" />
              </motion.article>
            ))}
          </div>
        </div>

        {/* Professional Experience */}
        <div>
          <div className="mb-8 flex items-center justify-between gap-4 sm:mb-10">
            <h3 className="text-xl font-semibold sm:text-2xl">
              {t.about.experienceTitle}
            </h3>
            <span className="text-xs font-medium tracking-widest text-gray-600">
              02 / 02
            </span>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {t.about.experience.map((item, index) => (
              <motion.article
                key={item.company}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-white/10 bg-[#101827]/70 p-5 transition-colors duration-300 hover:border-blue-500/40 sm:p-7"
              >
                <p className="mb-5 text-xs font-semibold tracking-wider text-blue-400">
                  {item.period}
                </p>

                <h4 className="mb-2 text-lg font-semibold leading-7 text-white sm:text-xl">
                  {item.role}
                </h4>

                <p className="mb-6 text-sm leading-6 text-gray-400">
                  {item.company}
                </p>

                <ul className="space-y-3 border-t border-white/10 pt-5">
                  {item.details.map((detail) => (
                    <li
                      key={detail}
                      className="flex items-start gap-3 text-sm leading-7 text-gray-400"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}

      {/* Skills Section */}
      <section
        id="skills"
        className="container-main relative scroll-mt-20 py-20 sm:py-28 lg:py-36"
      >
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 sm:mb-16"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-blue-400">
            {t.skills.eyebrow}
          </p>

          <h2 className="text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {t.skills.title}
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-gray-400 sm:mt-6 sm:text-base">
            {t.skills.description}
          </p>

          <div className="mt-6 h-1 w-16 rounded-full bg-blue-500" />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 sm:gap-5">
          {t.skills.categories.map((category, index) => (
            <motion.article
              key={category.number}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              whileHover={{ y: -5 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101827]/60 p-5 transition-colors duration-300 hover:border-blue-500/40 sm:p-7"
            >
              {/* Decorative Glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-blue-500/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

              {/* Category Header */}
              <div className="relative mb-7 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-blue-400 sm:text-xs">
                    CATEGORY / {category.number}
                  </span>

                  <h3 className="mt-4 text-lg font-semibold leading-7 text-white sm:text-xl">
                    {category.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-gray-500 sm:text-sm">
                    {category.subtitle}
                  </p>
                </div>

                <span className="shrink-0 text-3xl font-bold text-white/[0.06] transition-colors duration-300 group-hover:text-blue-500/20 sm:text-4xl">
                  {category.number}
                </span>
              </div>

              {/* Technology Chips */}
              <div className="relative flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 text-[11px] font-medium text-gray-300 transition-colors duration-300 hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300 sm:px-3 sm:text-xs"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-blue-500 transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </div>
      </section>

      {/* Projects Section */}

      {/* Projects Section */}
      <section
        id="projects"
        className="container-main relative scroll-mt-20 py-20 sm:py-28 lg:py-36"
      >
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 sm:mb-16"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-blue-400">
            {t.projects.eyebrow}
          </p>

          <h2 className="max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {t.projects.title}
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-gray-400 sm:mt-6 sm:text-base">
            {t.projects.description}
          </p>

          <div className="mt-6 h-1 w-16 rounded-full bg-blue-500" />
        </motion.div>

        {/* Project Cards */}
        <div className="grid gap-5 md:grid-cols-2 lg:gap-7">
          {t.projects.items.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
              }}
              whileHover={{ y: -5 }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101827]/60 transition-colors duration-300 hover:border-blue-500/40"
            >
              {/* Project Cover */}
              <div className="relative flex min-h-[190px] items-center justify-between overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#142b52] via-[#101827] to-[#080b12] px-5 py-7 sm:min-h-[210px] sm:px-8">
                <div className="absolute -right-12 -top-20 h-64 w-64 rounded-full bg-blue-500/15 blur-3xl transition-all duration-700 group-hover:bg-blue-500/30" />

                <div className="relative z-10 min-w-0">
                  <p className="mb-4 text-[9px] font-semibold tracking-[0.2em] text-blue-300 sm:text-[10px] sm:tracking-[0.25em]">
                    {project.category}
                  </p>

                  <h3 className="max-w-[260px] break-words text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {project.visual}
                  </h3>
                </div>

                <span className="relative z-10 ml-3 shrink-0 text-5xl font-bold text-white/[0.08] transition-transform duration-500 group-hover:-translate-y-2 sm:text-6xl">
                  {project.number}
                </span>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-blue-500 transition-all duration-500 group-hover:w-full" />
              </div>

              {/* Project Information */}
              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[10px] font-medium tracking-[0.18em] text-blue-400 sm:text-xs sm:tracking-widest">
                    PROJECT / {project.number}
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="text-gray-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400"
                  />
                </div>

                <h3 className="mb-3 text-lg font-semibold text-white sm:text-xl">
                  {project.title}
                </h3>

                <p className="text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                <div className="mt-auto pt-7">
                  <div className="mb-3 text-[10px] font-semibold tracking-widest text-gray-500">
                    TECH STACK
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-2 text-[10px] font-medium text-gray-300 transition-colors duration-300 hover:border-blue-500/40 hover:text-blue-300 sm:text-xs"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-gray-300 transition hover:text-blue-400"
                  >
                    <span>View on GitHub</span>
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Contact Section */}

      {/* Contact Section */}
      <section
        id="contact"
        className="container-main relative scroll-mt-20 py-20 sm:py-28 lg:py-36"
      >
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-[#101d35] via-[#0d1422] to-[#080b12] p-6 sm:p-10 lg:p-16"
        >
          {/* Background Decoration */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-500/15 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-blue-600/10 blur-[100px]" />

          <div className="relative z-10 max-w-3xl">
            <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-blue-400">
              {t.contactSection.eyebrow}
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {t.contactSection.title}
            </h2>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-gray-400 sm:text-base">
              {t.contactSection.description}
            </p>

            {/* Contact Information */}
            <div className="mt-10 grid gap-7 border-t border-white/10 pt-8 sm:mt-12 sm:grid-cols-2 sm:gap-8">
              <div className="min-w-0">
                <p className="mb-3 text-[10px] font-semibold tracking-widest text-gray-500 sm:text-xs">
                  {t.contactSection.emailLabel}
                </p>

                <a
                  href="mailto:abdelhaqmarouan70@gmail.com"
                  className="inline-flex max-w-full items-center gap-2 break-all text-sm font-medium text-gray-200 transition hover:text-blue-400 sm:text-base"
                >
                  abdelhaqmarouan70@gmail.com
                  <ArrowUpRight size={16} className="shrink-0" />
                </a>
              </div>

              <div>
                <p className="mb-3 text-[10px] font-semibold tracking-widest text-gray-500 sm:text-xs">
                  {t.contactSection.locationLabel}
                </p>

                <p className="text-sm font-medium text-gray-200 sm:text-base">
                  {t.contactSection.location}
                </p>
              </div>
            </div>

            {/* Email CTA */}
            <a
              href="mailto:abdelhaqmarouan70@gmail.com?subject=Portfolio%20Contact"
              className="mt-10 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-500/20 sm:mt-12 sm:w-auto"
            >
              <Mail size={18} />
              {t.contactSection.cta}
              <ArrowUpRight size={17} />
            </a>
          </div>
        </motion.div>
      </section>

      {/* Footer */}

      {/* Footer */}
      <footer className="container-main border-t border-white/10 py-8 sm:py-10">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          {/* Logo & Description */}
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <a href="#" className="text-xl font-bold tracking-tight">
              M<span className="text-blue-500">.</span>
            </a>

            <p className="text-center text-xs text-gray-500 sm:text-left">
              {t.contactSection.footer}
            </p>
          </div>

          {/* Copyright */}
          <p className="text-center text-xs text-gray-500">
            © {new Date().getFullYear()} Marouan Abdelhaq.
            {` ${t.contactSection.rights}`}
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/Marouan-Abdelhaq"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-400 transition hover:text-blue-400"
            >
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/marouan-abdelhaq-745529217"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-400 transition hover:text-blue-400"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
