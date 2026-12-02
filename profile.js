// Edit this file to update both the desktop and recruiter site.
window.portfolioProfile = {
  name: "Sanyam Sunil Jain",
  firstName: "Sanyam",
  initials: "SJ",
  location: "Boston, MA",
  headline: "I build backend systems and local AI agents.",
  summary: "I’m a computer science master’s student at Boston University. I build streaming systems, ML backends, and local agents that navigate phone menus. I’ve also trained models for American Sign Language recognition and fine-tuned vision-language models for satellite imagery.",

  contact: {
    email: "sanyamjain0315@gmail.com",
    phone: "",
    phoneHref: "",
    github: "https://github.com/sanyamjain0315",
    linkedin: "https://www.linkedin.com/in/sanyamsuniljain/",
  },

  // Paths start at the repository root; full https:// URLs also work.
  resumes: [
    { title: "AI résumé", url: "assets/resumes/Sanyam_Jain_Resume_AI_Engineer.pdf" },
    { title: "Backend résumé", url: "assets/resumes/Sanyam_Jain_Resume_SWE_Backend.pdf" },
  ],

  // Use an existing icon key or omit icon for a text-only capability.
  capabilities: [
    { icon: "backend", title: "ML backends", body: "Multi-vector document ingestion, RAG pipelines, and LLM fine-tuning and serving." },
    { icon: "data", title: "Streaming systems", body: "Go stream processing and real-time forecasting with Apache Kafka and PySpark." },
    { icon: "laptop", title: "Local agents", body: "Python and ollama agents that navigate insurance helplines." },
    { icon: "vision", title: "Vision & ML", body: "Sign recognition, multimodal learning and model evaluation." },
    { icon: "gpu", title: "GPU computing", body: "Parallel simulation and performance tuning with CUDA." },
  ],

  // The desktop tour has its own conversational copy.
  welcome: [
    {
      title: "Welcome home",
      body: "Hi, I am Sanyam Jain. I hope you like this windows 7 aesthetic because this is my favorite",
    },
    {
      title: "I’m into backend and systems engineering",
      body: "At Teachafy Labs, I built ML backends and RAG pipelines that ingested documents as multi-vector embeddings. I also fine-tuned and served LLMs.",
      prop: "server",
    },
    {
      title: "Systems engineering: NoDust",
      body: "I built NoDust to monitor construction sites across a city. Apache Kafka and PySpark stream sensor data for pollution alerts, and ML models forecast spikes.",
      prop: "server",
    },
    {
      title: "I like building local agents",
      body: "One of my favorite projects is the AWHS insurance call agent. I use Python and ollama to run local decision models that navigate phone menus, wait on hold, and alert the user when a human representative answers.",
      prop: "phone",
    },
    {
      title: "A few other things I’ve worked on",
      body: "I trained ASL recognition models at Talks.ai, improved caching in a Go stream-processing engine, and sped up a wildfire simulation with CUDA.",
      prop: "vision",
    },
    {
      title: "Make yourself at home",
      body: "Click a shortcut to open its folder. For a single-page profile, choose Recruiter view. Click the Start orb any time to replay this welcome.",
    },
  ],

  // Copy an item to add an entry. Keep IDs unchanged; url is optional.
  sections: [
    {
      id: "education",
      title: "Education",
      items: [
        {
          title: "Boston University",
          meta: "Boston, MA · Sep 2025 – Jan 2027 (expected)",
          body: "M.S. candidate in Computer Science, GPA 3.43. Selected coursework: BU Spark! ML, Multimodal Machine Learning, Streaming and Event Driven Systems, CUDA Programming and Graduate Algorithms.",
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
          meta: "Vision Models Developer · Remote · Jun 2025 – Jun 2026",
          body: "As one of two developers on a four-person team, trained American Sign Language models with up to 400M parameters. Benchmarked seven architectures for action recognition and trained two models for continuous sign recognition. Evaluated the Swin model on How2Sign.",
        },
        {
          title: "Teachafy Labs",
          meta: "Machine Learning Backend Developer Intern · Remote · Jul – Aug 2024",
          body: "Built two multilingual retrieval APIs and RAG pipelines with Firebase. Processed 35+ multimodal datasets on Vertex AI to generate multi-vector document embeddings. Fine-tuned and served LLMs, and evaluated LLaMA 3 and Gemini on questions about architectural regulations using handwritten and regional-language documents.",
        },
      ],
    },
    {
      id: "projects",
      title: "Highlight Projects",
      items: [
        {
          title: "NoDust pollution alerts",
          url: "https://github.com/sanyamjain0315/NoDust",
          meta: "Kafka, PySpark, XGBoost · Jun 2026",
          body: "Built a stream-processing system to monitor pollution at construction sites across a city. Used Apache Kafka and PySpark to process sensor events and issue alerts, and compared forecasting models, including XGBoost, to predict pollution spikes. Automated deployments to AWS EC2 with GitHub Actions.",
        },
        {
          title: "Caching a Go stream processor",
          meta: "Go · BU course project · Apr 2026",
          body: "Combined cache bypassing, asynchronous prefetching and cross-batch caching in a faculty research engine. Batches processed five times faster than the no-cache baseline. The research code is private.",
        },
        {
          title: "Simulating wildfire spread",
          url: "https://github.com/sanyamjain0315/cuda-wildfirespread-simulation",
          meta: "CUDA · Dec 2025",
          body: "Moved a Monte Carlo wildfire simulation onto the GPU. Dynamic parallelism, CUDA streams, tiling and thread coarsening delivered a 50× speedup over the CPU implementation.",
        },
        {
          title: "Reading land use from orbit",
          meta: "Qwen, Intern, Grad-CAM · BU course project",
          body: "Compared multimodal models from 1B to 32B parameters on satellite imagery. Used Grad-CAM to see which regions informed predictions; fine-tuning raised classification accuracy from 56–67% to about 75%. The course code is private.",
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
          title: "AWHS insurance call navigation agent",
          meta: "BU Spark ML client project · Python, ollama · Fall 2026",
          body: "Building a Python desktop app that uses a local model served with ollama to navigate insurance helplines, wait on hold, and notify the user when a representative answers. Built a simulated call environment to benchmark model latency and test whether each model dials, waits, or hands off at the right time.",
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
          body: "Computer vision, multimodal learning, RAG, LLM fine-tuning, Grad-CAM, PyTorch, TensorFlow, OpenCV, LangChain, llama.cpp, ollama",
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
  ],
};
