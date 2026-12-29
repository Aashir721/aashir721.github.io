// YOUR CONTENT. To add a project, skill or certificate, edit only this file.
// Copy one { ... } block, paste it below, change the text. Keep the commas.
window.PORTFOLIO = {
  about: [
    "Final-year Computer Science student at the University of Wah, specialising in machine learning, deep learning, computer vision and retrieval-augmented generation (RAG), with Python as my primary language.",
    "I build end-to-end AI solutions: data preparation, model training, evaluation and deployment into web, desktop and mobile applications.",
    "My experience includes internships at Pakistan Ordnance Factories and Berry Creative Solutions. I intend to pursue an MS in Data Science."
  ],

  // Newest first. Use link: "" if a project is not on GitHub yet.
  projects: [
    {
      title: "Medicine Alternative Finder",
      text: "Finds cheaper brands with the same active ingredient across medicine lists from 5 countries, on web, desktop and Android.",
      tags: ["Python", "Flask", "Android", "Offline search"],
      image: "https://raw.githubusercontent.com/aashir721/medicine-alternative-finder/HEAD/docs/screenshots/web-home.png",
      link: "https://github.com/aashir721/medicine-alternative-finder"
    },
    {
      title: "Brain Tumor MRI Classifier",
      text: "Classifies brain MRI scans into four categories, with 95.44% test accuracy. For research and education only.",
      tags: ["Deep Learning", "TensorFlow", "Flask", "Grad-CAM"],
      image: "https://raw.githubusercontent.com/aashir721/brain-tumor-mri-classifier/HEAD/docs/screenshots/scan_selected.png",
      link: "https://github.com/aashir721/brain-tumor-mri-classifier"
    },
    {
      title: "Alloy Property Predictor",
      text: "Predicts the hardness and strength of high entropy alloys using machine learning.",
      tags: ["Machine Learning", "Python", "Orange", "Power BI"],
      image: "https://raw.githubusercontent.com/aashir721/alloy-property-predictor/HEAD/figures/workflow_screenshot_ys.png",
      link: "https://github.com/aashir721/alloy-property-predictor"
    }
  ],

  skills: [
    { group: "AI and data", items: ["Machine Learning", "Deep Learning", "Computer Vision", "RAG", "Data Science"] },
    { group: "Languages", items: ["Python", "C++", "SQL"] },
    { group: "Libraries and tools", items: ["TensorFlow / Keras", "YOLO", "Pandas", "Flask", "Django", "Orange", "Power BI"] },
    { group: "Apps", items: ["Web", "Desktop", "Android"] }
  ],

  experience: [
    {
      role: "AI & Machine Learning Intern",
      place: "Berry Creative Solutions · On-site",
      date: "Aug 2026 – Sep 2026",
      certificate: "certificates/berry-internship.png",
      text: "Completed a six-week programme in artificial intelligence, machine learning and model training, and received a Certificate of Completion."
    },
    {
      role: "IT Intern",
      place: "Pakistan Ordnance Factories · On-site",
      date: "Jul 2026 – Aug 2026",
      certificate: "certificates/pof-internship.jpg",
      text: "Developed 5+ internal web applications with Python, Django and SQL, serving 200+ employees across 3 departments."
    }
  ],

  education: [
    { role: "BS Computer Science", place: "University of Wah", date: "Sep 2023 – Jul 2027", text: "CGPA 3.1 / 4.0" },
    { role: "FSc Pre-Engineering", place: "FG Science Degree College for Men", date: "Aug 2021 – May 2023", text: "" }
  ],

  // To add a certificate: put its picture in the "certificates" folder,
  // then copy one line below and change the title and file name.
  certificates: [
    { title: "AI & ML Internship", by: "Berry Creative Solutions", date: "Sep 2026", image: "certificates/berry-internship.png" },
    { title: "Internship, AI - IT Department", by: "Pakistan Ordnance Factories", date: "Sep 2026", image: "certificates/pof-internship.jpg" },
    { title: "Project Exhibition Appreciation", by: "Rock Paper Scissor Play", date: "Jul 2024", image: "certificates/project-exhibition.jpg" },
    { title: "TechOn’24 Programming Pro, participation", by: "University of Wah", date: "Jun 2024", image: "certificates/techon-2024.jpg" },
    { title: "C++ Language Course, A grade", by: "Digitec Training Centre", date: "Aug 2023", image: "certificates/cpp-course.jpg" },
    { title: "Mathematical Olympiad, participation", by: "COMSATS Wah Campus", date: "Mar 2023", image: "certificates/comsats-olympiad.jpg" }
  ]
};
