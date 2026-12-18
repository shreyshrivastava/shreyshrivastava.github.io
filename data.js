window.PROJECTS = [
 {
  "title": "Bina Line",
  "image": "binaline-staff.png",
  "imageAlt": "Bina Line staff screen with live queues per department and emergencies on top",
  "imageCaption": "Staff queue screen",
  "category": "Featured",
  "icon": "project",
  "tags": [
   "Voice AI",
   "Whisper",
   "Gemma 3",
   "Kokoro TTS",
   "Hindi",
   "Docker"
  ],
  "problem": "Patients in Indian hospital OPDs queue for hours to register, and older people, people who find forms hard and people without a smartphone are left behind.",
  "built": "A voice receptionist, Seva, that takes a patient's complaint in Hindi, English or Hinglish, checks for emergency signs first, sends them to the right department and gives a token with a time. Speech-to-text, the model and the voice all run on one computer in the hospital, with no internet or API keys.",
  "result": "The Hindi speech model gets 9.1% of words wrong on 60 FLEURS recordings at 0.8 s an answer, against 40% for plain Whisper small. Rules miss 9 of 12 held-out emergencies, so it is a registration aid next to triage staff.",
  "github": "https://github.com/shreyshrivastava/binaline",
  "video": "assets/video/binaline-demo.mp4",
  "poster": "assets/video/binaline-demo-poster.jpg",
  "videoAlt": "Bina Line showcase: Seva books a token in Hindi, flags an emergency and updates the staff queue and hall TV",
  "hackathon": "Scaler hackathon, top 500 of 30,000"
 },
 {
  "title": "AcademicForge",
  "hackathon": "AMD GenAI Hackathon",
  "image": "academicforge.png",
  "imageAlt": "AcademicForge research search interface with paper results and research lens controls",
  "imageCaption": "Research search interface",
  "category": "Featured",
  "icon": "project",
  "tags": [
   "GenAI",
   "Hybrid retrieval",
   "FastAPI",
   "Streamlit",
   "BGE",
   "Gemma",
   "MLX",
   "ROCm"
  ],
  "problem": "Getting from a research question to a plan means hours of searching and reading.",
  "built": "A self-hosted research assistant. It searches arXiv and Semantic Scholar by keyword and by meaning (BM25 and BGE), then a local Gemma model drafts a research plan with citations.",
  "result": "It scores 0.73 nDCG@10 on 300 BEIR SciFact queries and runs on Apple MLX, CUDA and ROCm.",
  "github": "https://github.com/shreyshrivastava/AcademicForge",
  "demo": "https://academicforge-demo.streamlit.app/",
  "video": "assets/video/academicforge-demo.mp4",
  "poster": "assets/video/academicforge-demo-poster.jpg",
  "videoAlt": "AcademicForge demo: a research question, papers ranked from arXiv, a summary and a plan with findings cited back to the papers"
 },
 {
  "title": "Bhopal Safety Intelligence",
  "image": "bhopal-safety.jpg",
  "imageAlt": "Bhopal Safety Intelligence dashboard with a map of locality pins and police facilities",
  "imageCaption": "Dashboard preview / Repository screenshot",
  "category": "Data",
  "icon": "project",
  "tags": [
   "Streamlit",
   "Leaflet",
   "Python",
   "Open data"
  ],
  "problem": "Police publish reports one post at a time, so it is hard to see where things happen.",
  "built": "A map dashboard of police publications and police facilities. Every pin links back to its official source.",
  "result": "It maps 9 publications and 48 facilities and has 21 automated tests. It gives no risk scores, because the data cannot support them.",
  "github": "https://github.com/shreyshrivastava/bhopal-crime-safety-intelligence",
  "demo": "https://bhopalcrimesafety.streamlit.app/",
  "video": "assets/video/bhopal-demo.mp4",
  "poster": "assets/video/bhopal-demo-poster.jpg",
  "videoAlt": "Bhopal Safety Intelligence walkthrough: opening a pin's source, turning off a category, filtering by report type, and viewing analytics and records"
 },
 {
  "title": "AI Healthcare Intel Engine",
  "image": "healthcare-intel.png",
  "imageAlt": "Healthcare Intel Engine application showing drug interaction analysis",
  "imageCaption": "Drug interaction analysis interface",
  "category": "Featured",
  "icon": "project",
  "tags": [
   "Healthcare AI",
   "Risk scoring",
   "Drug interaction"
  ],
  "problem": "Clinical AI demos often rely on models whose decisions are hard to check.",
  "built": "A decision-support demo for triage, second opinions and drug interactions. The reasoning follows fixed rules you can read, with MiniLM embeddings as an option.",
  "result": "I validated it on 32 synthetic patient scenarios. It runs live with tests in CI, and it is not a medical device.",
  "github": "https://github.com/shreyshrivastava/ai-healthcare-intel-engine",
  "demo": "https://healthcare-intel-engine-shrey.streamlit.app/",
  "video": "assets/video/healthcare-intel-demo.mp4",
  "poster": "assets/video/healthcare-intel-demo-poster.jpg",
  "videoAlt": "Healthcare Intelligence Engine demo: symptoms routed to Cardiology, a report rated High risk, and a warfarin and aspirin interaction flagged"
 },
 {
  "title": "FallGuard: Phone to Watch",
  "category": "Featured",
  "icon": "code",
  "tags": [
   "Wear OS",
   "Kotlin",
   "CNN+LSTM",
   "On-device ML"
  ],
  "problem": "After a hard fall, someone may not be able to call for help. Our phone app could only detect a fall from your pocket.",
  "built": "FallGuard AI was our hackathon phone app, and I built its activity-recognition pipeline. I then moved detection to the wrist with FallGuard Watch. A CNN+LSTM model and checks for impact and rotation trigger \"Are you OK?\", and the phone can text your location and call.",
  "result": "The phone work reached 87.2% accuracy on unseen subjects. The watch catches 92.9% of falls in WEDA-FALL and 88.5% in UMAFall, and runs on real hardware. False alarms are still the main problem.",
  "image": "fallguard-dashboard.png",
  "imageAlt": "FallGuard Watch demo",
  "github": "https://github.com/shreyshrivastava/fallguard-watch",
  "video": "assets/video/fallguard-watch-demo.mp4",
  "poster": "assets/video/fallguard-watch-demo-poster.jpg",
  "videoAlt": "FallGuard Watch demo: a fall is detected, the watch asks Are you OK?, and the phone texts a map link and calls for help",
  "hackathon": "IBM hackathon, then solo",
  "links": [
   {
    "label": "FallGuard AI (phone)",
    "url": "https://github.com/kushagr-tech/fall_detection"
   },
   {
    "label": "FallGuard Watch",
    "url": "https://github.com/shreyshrivastava/fallguard-watch"
   }
  ]
 },
 {
  "title": "Claim Detection on Russia-Ukraine Conflict",
  "image": "claim-detection.png",
  "imageAlt": "Confusion matrix saved by the BERT and SVM claim detection notebook",
  "imageCaption": "Original notebook output",
  "category": "NLP",
  "icon": "project",
  "tags": [
   "BERT",
   "SVM",
   "Fact checking"
  ],
  "problem": "News about the conflict contains more claims than anyone can check by hand.",
  "built": "For my MSc dissertation I used BERT and an SVC to classify claims and rank the evidence, then rebuilt the work as a FastAPI service.",
  "result": "The original study scored 0.91 F1 on its test set, and the service has 27 automated tests. It is a research prototype.",
  "github": "https://github.com/shreyshrivastava/claim-detection-project-on-Russia-and-conflict",
  "demo": "https://claim-detection-project.vercel.app",
  "video": "assets/video/claim-detection-demo.mp4",
  "poster": "assets/video/claim-detection-demo-poster.jpg",
  "videoAlt": "Claim Evidence Checker demo: a claim about a generator delivery comes back Supported with ranked news sources, then a power-plant claim comes back Refuted",
  "hackathon": "MSc dissertation"
 },
 {
  "title": "Aftercall",
  "image": "aftercall-evals.png",
  "imageAlt": "Aftercall evaluation report with every gate passing on synthetic data",
  "imageCaption": "Eval gates report (synthetic data)",
  "category": "Featured",
  "icon": "project",
  "tags": [
   "Voice AI",
   "Python",
   "State machine",
   "RAG",
   "Evals",
   "UK healthcare"
  ],
  "problem": "After a first call books a patient in, someone still has to ring them back on day 1, 3 and 7, check who they are and hand risky cases to a person.",
  "built": "A follow-up voice assistant prototype for UK clinical pathways. It schedules calls in the 08:00 to 20:00 UK window, retries when nobody answers, verifies identity before saying anything personal, reschedules through a mock EHR and hands over with a short summary when anything looks risky.",
  "result": "On synthetic data it passes every eval gate: 100% red-flag recall on 90 items, 98.3% intent accuracy and zero duplicate bookings over 1,000 chaos runs. On an untuned paraphrase set red-flag recall drops to 25%, so it is not safe for live use yet.",
  "github": "https://github.com/shreyshrivastava/aftercall",
  "video": "assets/video/aftercall-demo.mp4",
  "poster": "assets/video/aftercall-demo-poster.jpg",
  "videoAlt": "AfterCall staff console with synthetic data: overview of who needs a human, the handover queue by priority, and an emergency call transcript with its P1 handover"
 },
 {
  "title": "Gas Cylinder Detection System",
  "image": "gas-cylinder-publication.png",
  "imageAlt": "Springer publication page for Deep Learning Based Object Detection on Gas Cylinders",
  "imageCaption": "Published research / Springer",
  "category": "Research",
  "icon": "book",
  "tags": [
   "Publication",
   "Forecasting",
   "AI safety"
  ],
  "problem": "Counting gas cylinders on delivery trucks by hand leaves room for illegal sales.",
  "built": "A YOLOv5 model that detects and counts the cylinders on a truck.",
  "result": "The research was published by Springer in 2024.",
  "publication": "https://link.springer.com/chapter/10.1007/978-3-031-56586-1_75"
 },
 {
  "title": "agent-ops",
  "image": "agent-ops.png",
  "imageAlt": "agent-ops terminal session fixing a webhook signature check with a local model",
  "imageCaption": "Terminal session / Repository screenshot",
  "category": "Featured",
  "icon": "code",
  "tags": [
   "Python",
   "Ollama",
   "Local model",
   "CLI"
  ],
  "problem": "Coding agents can change files and run commands without you watching closely.",
  "built": "A coding agent that runs on a local model through Ollama. It asks before every file change and command, and saves each run so you can replay it.",
  "result": "In a small benchmark it fixed 9 of 10 bugs against 7 of 10 for the baseline, in 108 seconds against 200.",
  "github": "https://github.com/shreyshrivastava/agent-ops"
 },
 {
  "title": "Agentic Honeypot System",
  "image": "agentic-honeypot.png",
  "imageAlt": "Agentic Honeypot API returning scam detection and extracted intelligence for synthetic input",
  "imageCaption": "Local API run / Lightweight rules mode",
  "category": "Featured",
  "icon": "project",
  "tags": [
   "Agents",
   "Security",
   "Prompt pipelines"
  ],
  "problem": "Scam messages hide payment details that someone needs to find quickly.",
  "built": "A service that uses DistilBERT and weighted rules to flag scams, reply carefully and pull out UPI IDs, bank details and links.",
  "result": "It runs locally with CI. I tested it on 160 synthetic samples, so real-world accuracy is unknown.",
  "github": "https://github.com/shreyshrivastava/agentic-honeypot"
 },
 {
  "title": "Pupil Anomaly Detection",
  "image": "pupil-anomaly.png",
  "imageAlt": "Pupil Anomaly Detection Streamlit application interface",
  "imageCaption": "Pupil tracking application",
  "category": "Computer Vision",
  "icon": "project",
  "tags": [
   "MediaPipe",
   "Real-time CV",
   "Anomaly detection"
  ],
  "problem": "Comparing how two pupils react is hard to judge by eye.",
  "built": "A MediaPipe pipeline that tracks both pupils over time, flags unusual differences and writes a report.",
  "result": "There is a live demo for screening. It does not diagnose anything.",
  "github": "https://github.com/shreyshrivastava/pupil-anomaly-detection",
  "demo": "https://pupil-response-analyzer.onrender.com"
 },
 {
  "title": "Website Analytics Automation",
  "hackathon": "Greendeck Hackathon, 1st place",
  "category": "Systems",
  "tags": [
   "Python",
   "Slack API",
   "Automation"
  ],
  "problem": "Someone had to report website engagement by hand, again and again.",
  "built": "A Python automation that collects the engagement numbers and posts them to Slack.",
  "result": "It won 1st place at the Greendeck Big Data and Automation Hackathon in 2022."
 }
];
