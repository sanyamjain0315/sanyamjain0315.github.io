window.profileSections = [
  {
    id: "profile",
    title: "Profile",
    items: [
      {
        title: "Sanyam Sunil Jain",
        meta: "Boston, MA",
        body: "I build computer vision models and the systems that move data. At Boston University, my work ranges from measuring what multimodal models see in satellite images to reducing latency in Go stream processors.",
      },
    ],
  },
  {
    id: "education",
    title: "Education",
    items: [
      {
        title: "Boston University",
        meta: "Boston, MA · Sep 2025 – Jan 2027 (expected)",
        body: "M.S. candidate in Computer Science, GPA 3.43. Selected coursework: Multimodal Machine Learning, Streaming and Event Driven Systems, Advanced Databases, CUDA Programming and Graduate Algorithms.",
      },
      {
        title: "University of Mumbai",
        meta: "Mumbai, India · Sep 2021 – May 2025",
        body: "B.Tech in AI & Data Science.",
      },
    ],
  },
  {
    id: "experience",
    title: "Experience",
    items: [
      {
        title: "Talks.ai",
        meta: "Vision Models Developer · Remote · Jun 2025 – present",
        body: "As one of two developers on a four-person team, trained American Sign Language models with up to 400M parameters. Benchmarked seven architectures for action recognition and trained two models for continuous sign recognition. The Swin model reached a 40% word error rate on How2Sign.",
      },
      {
        title: "Teachafy Labs",
        meta: "Machine Learning Backend Developer Intern · Remote · Jul – Aug 2024",
        body: "Built two multilingual retrieval APIs with Firebase ingestion pipelines. Processed 35+ multimodal datasets on Vertex AI and evaluated LLaMA3 and Gemini on architectural regulations, including handwritten and regional-language documents.",
      },
    ],
  },
  {
    id: "projects",
    title: "Selected projects",
    items: [
      {
        title: "Caching a Go stream processor",
        meta: "Go · BU course project · Apr 2026",
        body: "Combined cache bypassing, asynchronous prefetching and cross-batch caching in a faculty research engine. Batches processed five times faster than the no-cache baseline. The research code is private.",
      },
      {
        title: "Reading land use from orbit",
        meta: "Qwen, Intern, Grad-CAM · BU course project",
        body: "Compared multimodal models from 1B to 32B parameters on satellite imagery. Used Grad-CAM to see which regions informed predictions; fine-tuning raised classification accuracy from 56–67% to about 75%. The course code is private.",
      },
      {
        title: "NoDust pollution alerts",
        url: "https://github.com/sanyamjain0315/NoDust",
        meta: "Kafka, PySpark, XGBoost · Jun 2026",
        body: "Streamed sensor events to monitoring dashboards and compared forecasting methods to detect extreme pollution surges. Automated deployments to AWS EC2 with GitHub Actions.",
      },
      {
        title: "Simulating wildfire spread",
        url: "https://github.com/sanyamjain0315/cuda-wildfirespread-simulation",
        meta: "CUDA · Dec 2025",
        body: "Moved a Monte Carlo wildfire simulation onto the GPU. Dynamic parallelism, CUDA streams, tiling and thread coarsening delivered a 50× speedup over the CPU implementation.",
      },
      {
        title: "Detecting generated images",
        url: "https://github.com/sanyamjain0315/generated-image-detection",
        meta: "GANs · May 2025",
        body: "Built a discriminator that distinguishes AI-generated images from real media with over 90% detection accuracy.",
      },
      {
        title: "YT Gatekeeper",
        url: "https://github.com/sanyamjain0315/yt-gatekeeper",
        meta: "Chrome extension · Published on the Web Store",
        body: "Shows daily YouTube time on first load and delays the continue button, giving viewers a moment to reconsider before watching.",
      },
    ],
  },
  {
    id: "upcoming",
    title: "In progress",
    items: [
      {
        title: "A phone-tree agent for medical administration",
        meta: "BU Spark ML client project · Python, llama.cpp · Fall 2026",
        body: "Building a desktop app that navigates phone menus with a local model, waits on hold and notifies the user when a representative answers. Built a simulated call environment to compare candidate models on response time and whether they dial, wait or hand off correctly.",
      },
    ],
  },
  {
    id: "leadership",
    title: "Leadership",
    items: [
      {
        title: "Nirmaan Hyperloop",
        meta: "Research Lead & Software Member · Nov 2022 – Jun 2025",
        body: "Led six students in a study of public sentiment about Hyperloop and presented it at European Hyperloop Week 2024 at TU Delft. Co-developed Python software for prototype pod propulsion, braking and sensor reporting.",
      },
      {
        title: "TCET Open Source",
        meta: "Executive Director, AI Team · Aug 2023 – Jun 2024",
        body: "Guided seven team members and built a pipeline that parsed GitHub and LinkedIn profiles for a résumé-screening tool used by hundreds of students.",
      },
    ],
  },
  {
    id: "skills",
    title: "Skills",
    items: [
      {
        title: "Languages",
        meta: "Programming",
        body: "Go, Python, Java, C/C++, SQL, CUDA",
      },
      {
        title: "Models & methods",
        meta: "Machine learning",
        body: "Computer vision, multimodal learning, RAG, LLM fine-tuning, Grad-CAM, PyTorch, TensorFlow, OpenCV, LangChain, llama.cpp",
      },
      {
        title: "APIs & pipelines",
        meta: "Backend and data",
        body: "FastAPI, REST APIs, Kafka, PySpark, Postgres, Firebase",
      },
      {
        title: "Infrastructure",
        meta: "Cloud and delivery",
        body: "AWS EC2 and S3, Google Cloud Vertex AI, VMs and Cloud Functions, GitHub Actions, Docker, Git, Linux",
      },
    ],
  },
];
