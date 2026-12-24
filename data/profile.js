// Single source of truth for the site and the agent. Edit here; both pick it up.

const PROJECTS = [
  {
    "id": "copilot",
    "group": 0,
    "kind": "LLM agent",
    "title": "Context AI Copilot",
    "summary": "Answers questions about Yahoo's data from the trusted enterprise catalog.",
    "steps": [
      "Question",
      "Catalog + lineage",
      "Agent",
      "Scored answer"
    ],
    "highlight": 2,
    "metric": "6 → 9 / 10",
    "metricCaption": "answer quality across 120 scored runs",
    "problem": "People had to chase data owners to get answers about Yahoo's data.",
    "approach": "An LLM agent grounded in the enterprise catalog, with lineage across BigQuery, Airflow and Spanner. I designed retrieval and the Spanner integration that made Consumer Data, including property graphs, discoverable for the first time.",
    "result": "Answer quality rose from 6 to 9 out of 10 across 120 scored runs. Users get grounded, cited answers.",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "User question",
          "label": "asks"
        }
      ],
      "core": {
        "title": "Context AI Copilot",
        "sub": "LLM agent: plan, retrieve, answer"
      },
      "branch": {
        "title": "Enterprise catalog + lineage",
        "sub": "BigQuery · Airflow · Spanner",
        "label": "MCP tools"
      },
      "outputs": [
        {
          "text": "Grounded, cited answer",
          "label": "answers"
        },
        {
          "text": "Scored evaluation runs",
          "label": "scores"
        }
      ]
    }
  },
  {
    "id": "spec",
    "group": 0,
    "kind": "Code review agent",
    "title": "spec-check agent",
    "summary": "Verifies every production change against its written spec.",
    "steps": [
      "Pull request",
      "Written spec",
      "Agent",
      "Review"
    ],
    "highlight": 2,
    "metric": "2,530",
    "metricCaption": "AI code reviews in its first four weeks",
    "problem": "Every production change needed to be verified against its written spec.",
    "approach": "An agent that verifies every production change against its spec, built as part of the agentic engineering track I owned.",
    "result": "2,530 AI code reviews in its first four weeks.",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "Production change",
          "label": "diff"
        },
        {
          "text": "Written spec",
          "label": "rules"
        }
      ],
      "core": {
        "title": "spec-check agent",
        "sub": "compares the change with its spec"
      },
      "branch": {
        "title": "Agentic harness",
        "sub": "used by ~14 teams",
        "label": "runs in"
      },
      "outputs": [
        {
          "text": "Review on the change",
          "label": "verdict"
        }
      ]
    }
  },
  {
    "id": "cost",
    "group": 0,
    "kind": "MCP agent",
    "title": "Pipeline Cost Flow",
    "summary": "Shows each Airflow pipeline's cloud cost.",
    "steps": [
      "Airflow pipeline",
      "MCP tools",
      "Agent",
      "Cost per pipeline"
    ],
    "highlight": 2,
    "metric": "Award winner",
    "metricCaption": "Coolest Learning Award, Q4 2025",
    "problem": "Show teams what each Airflow pipeline costs in the cloud, and where to save.",
    "approach": "An MCP agent that shows each Airflow pipeline's cloud cost and recommends savings.",
    "result": "Won the Coolest Learning Award at Yahoo's Central Tech CTO Innovation Day, Q4 2025.",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "Team question",
          "label": "asks"
        }
      ],
      "core": {
        "title": "Pipeline Cost Flow",
        "sub": "MCP agent"
      },
      "branch": {
        "title": "Airflow runs + cloud cost data",
        "sub": "one view per pipeline",
        "label": "MCP tools"
      },
      "outputs": [
        {
          "text": "Cost per pipeline",
          "label": "shows"
        },
        {
          "text": "Savings recommendations",
          "label": "suggests"
        }
      ]
    }
  },
  {
    "id": "lens",
    "group": 0,
    "kind": "Chrome extension · Hackathon win",
    "title": "Yahoo Lens",
    "summary": "Links articles to Finance, Sports and News insights, using Claude.",
    "steps": [
      "Article",
      "Chrome extension",
      "Claude",
      "Linked insights"
    ],
    "highlight": 2,
    "metric": "48 hours",
    "metricCaption": "to build, at a company-wide hackathon",
    "problem": "Help readers go from any article to related Yahoo insights.",
    "approach": "A Claude-based extension that links any article to related Finance, Sports and News insights and guides readers into Yahoo Scout, the AI search.",
    "result": "Built in 48 hours. Won Best Use of Yahoo AI at the company-wide AI hackathon, May 2026.",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "Any article",
          "label": "reads"
        }
      ],
      "core": {
        "title": "Yahoo Lens",
        "sub": "Chrome extension"
      },
      "branch": {
        "title": "Claude",
        "sub": "finds related topics",
        "label": "prompts"
      },
      "outputs": [
        {
          "text": "Finance, Sports, News insights",
          "label": "links"
        },
        {
          "text": "Yahoo Scout AI search",
          "label": "guides"
        }
      ]
    }
  },
  {
    "id": "prod",
    "group": 0,
    "kind": "Developer tooling",
    "title": "Claude Code workflows",
    "summary": "Workflows and guardrails that let teams ship with Claude Code.",
    "steps": [
      "Spec",
      "Claude Code",
      "Guardrails",
      "Merge"
    ],
    "highlight": 2,
    "metric": "25% faster",
    "metricCaption": "write-to-merge time",
    "problem": "Yahoo's company-wide Agentic Development Program needed a safe, repeatable way for teams to ship with Claude Code.",
    "approach": "Claude Code workflows and guardrails, backed by 2,708 automated tests.",
    "result": "Write-to-merge time cut by 25%. A non-engineer shipped a production fix in about 3 minutes.",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "Engineer's task",
          "label": "request"
        },
        {
          "text": "Written spec",
          "label": "rules"
        }
      ],
      "core": {
        "title": "Claude Code workflows",
        "sub": "spec-driven development"
      },
      "branch": {
        "title": "Guardrails",
        "sub": "2,708 automated tests",
        "label": "checks"
      },
      "outputs": [
        {
          "text": "Merged change",
          "label": "25% faster"
        }
      ]
    }
  },
  {
    "id": "airflow",
    "group": 0,
    "kind": "Data platform",
    "title": "Airflow Cloud Commons",
    "summary": "Multi-cloud platform running pipelines for Search, News, Sports and Finance.",
    "steps": [
      "Team pipelines",
      "Airflow Cloud Commons",
      "AWS + GCP",
      "Running jobs"
    ],
    "highlight": 1,
    "metric": "~14 teams",
    "metricCaption": "run their pipelines on it",
    "problem": "About 14 teams across Search, News, Sports and Finance needed one platform to run their pipelines on both AWS and GCP.",
    "approach": "A multi-cloud Airflow platform on AWS EMR and GCP Dataproc, co-built with my team.",
    "result": "About 14 teams run their pipelines on it, including Search, News, Sports and Finance.",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "Search · News pipelines",
          "label": "DAGs"
        },
        {
          "text": "Sports · Finance pipelines",
          "label": "DAGs"
        }
      ],
      "core": {
        "title": "Airflow Cloud Commons",
        "sub": "shared multi-cloud platform"
      },
      "branch": null,
      "outputs": [
        {
          "text": "AWS EMR",
          "label": "runs on"
        },
        {
          "text": "GCP Dataproc",
          "label": "runs on"
        }
      ]
    }
  },
  {
    "id": "spanner",
    "group": 0,
    "kind": "Data connector",
    "title": "Cloud Spanner connector",
    "summary": "Brings Cloud Spanner datasets into the DataHub catalog.",
    "steps": [
      "Cloud Spanner",
      "Connector",
      "DataHub catalog",
      "Validated"
    ],
    "highlight": 1,
    "metric": "113 / 113",
    "metricCaption": "datasets validated on the first run",
    "problem": "Consumer Data in Cloud Spanner, including property graphs, could not be discovered in the data catalog.",
    "approach": "A Cloud Spanner connector for DataHub.",
    "result": "113 of 113 datasets validated on the first run.",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "Cloud Spanner datasets",
          "label": "metadata"
        }
      ],
      "core": {
        "title": "Spanner connector",
        "sub": "for DataHub"
      },
      "branch": {
        "title": "Validation run",
        "sub": "113 / 113 datasets",
        "label": "verifies"
      },
      "outputs": [
        {
          "text": "DataHub catalog",
          "label": "ingests"
        },
        {
          "text": "Context AI Copilot",
          "label": "feeds"
        }
      ]
    }
  },
  {
    "id": "driving",
    "group": 1,
    "kind": "Deep learning research",
    "title": "Driving perception",
    "summary": "Self-supervised perception project in Yann LeCun's Deep Learning course.",
    "steps": [
      "6 car cameras",
      "SimCLR pretraining",
      "Detection models",
      "Top-down road map"
    ],
    "highlight": 2,
    "metric": "11th of 58",
    "metricCaption": "teams in the course competition",
    "problem": "Predict a top-down road map and detect objects from six car cameras.",
    "approach": "Self-supervised pretraining with SimCLR, then fine-tuned ResNet, DeepLab, Faster R-CNN and RetinaNet in PyTorch. Advised by Prof. Yann LeCun and Alfredo Canziani.",
    "result": "Placed 11th of 58 teams.",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "6 car cameras",
          "label": "images"
        }
      ],
      "core": {
        "title": "SimCLR pretraining",
        "sub": "self-supervised"
      },
      "branch": {
        "title": "Detection models",
        "sub": "ResNet · DeepLab · R-CNN · RetinaNet",
        "label": "fine-tune"
      },
      "outputs": [
        {
          "text": "Top-down road map",
          "label": "predicts"
        },
        {
          "text": "Detected objects",
          "label": "detects"
        }
      ]
    }
  },
  {
    "id": "rl",
    "group": 1,
    "kind": "Cognitive modelling research",
    "title": "Human priors vs deep RL",
    "summary": "How human priors compare with deep RL agents in video games.",
    "steps": [
      "Flappy Bird",
      "Masked priors",
      "Dueling DQN agent",
      "Human comparison"
    ],
    "highlight": 2,
    "metric": "",
    "metricCaption": "",
    "problem": "How much does prior knowledge help when playing a video game?",
    "approach": "Compared human players with a Dueling DQN agent on Flappy Bird, masking semantics and affordances to isolate which priors matter. Advised by Dr. Brenden Lake and Dr. Todd Gureckis.",
    "result": "",
    "link": "https://github.com/Lakshmiaddepalli/Human-Priors-and-Deep-Reinforcement-Learning-for_Video-Games",
    "diagram": {
      "inputs": [
        {
          "text": "Human players",
          "label": "play"
        },
        {
          "text": "Dueling DQN agent",
          "label": "plays"
        }
      ],
      "core": {
        "title": "Flappy Bird",
        "sub": "original and masked versions"
      },
      "branch": {
        "title": "Masked priors",
        "sub": "semantics and affordances removed",
        "label": "variants"
      },
      "outputs": [
        {
          "text": "Which priors matter",
          "label": "measures"
        }
      ]
    }
  },
  {
    "id": "multi",
    "group": 1,
    "kind": "Computer vision research",
    "title": "Multimodal retrieval",
    "summary": "Self-supervised image retrieval from text queries, trained on Wikipedia articles.",
    "steps": [
      "Wikipedia images",
      "AlexNet CNN",
      "Shared topic space",
      "Image retrieval"
    ],
    "highlight": 1,
    "metric": "33.67%",
    "metricCaption": "top-10 retrieval accuracy",
    "problem": "Find the right image for a text query without labelled training data.",
    "approach": "Trained an AlexNet CNN to predict the LDA topic context of Wikipedia images, then projected images and text queries into a shared topic space. Computer Vision course with Prof. Rob Fergus.",
    "result": "33.67% top-10 retrieval accuracy, on par with supervised models and better than unsupervised ones.",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "Wikipedia images",
          "label": "pixels"
        },
        {
          "text": "Article text",
          "label": "LDA topics"
        }
      ],
      "core": {
        "title": "AlexNet CNN",
        "sub": "predicts topic context"
      },
      "branch": {
        "title": "Shared topic space",
        "sub": "images and text queries",
        "label": "projects"
      },
      "outputs": [
        {
          "text": "Images for a text query",
          "label": "retrieves"
        }
      ]
    }
  },
  {
    "id": "crime",
    "group": 1,
    "kind": "Big data project",
    "title": "Chicago crime prediction",
    "summary": "Crime prediction and a safe-places recommender on Spark.",
    "steps": [
      "Crime data",
      "Spark features",
      "ML models",
      "Safe places"
    ],
    "highlight": 2,
    "metric": "",
    "metricCaption": "",
    "problem": "Help Chicago police manage resources, and help people find safe places to live.",
    "approach": "An arrest-prediction model from 7 inputs (logistic regression and a neural net) and a K-means safe-places recommender on Google Maps, over six public datasets. Spark, MLlib, H2O.ai, Tableau.",
    "result": "",
    "link": "https://github.com/Lakshmiaddepalli/BigDataProject",
    "diagram": {
      "inputs": [
        {
          "text": "Crime + offender data",
          "label": "ETL"
        },
        {
          "text": "Census, health, housing data",
          "label": "ETL"
        }
      ],
      "core": {
        "title": "Spark pipeline",
        "sub": "Spark SQL · MLlib · H2O.ai"
      },
      "branch": null,
      "outputs": [
        {
          "text": "Arrest prediction model",
          "label": "trains"
        },
        {
          "text": "Safe-places recommender",
          "label": "clusters"
        }
      ]
    }
  },
  {
    "id": "toxic",
    "group": 1,
    "kind": "NLP project",
    "title": "Toxic comment classification",
    "summary": "Multi-label classification of toxic comments with deep learning.",
    "steps": [
      "Comments",
      "CNN, LSTM, GRU",
      "Multi-label classifier",
      "Toxicity labels"
    ],
    "highlight": 1,
    "metric": "97.5%",
    "metricCaption": "accuracy with the RNN model",
    "problem": "Flag toxic comments across several labels at once.",
    "approach": "Compared CNN, LSTM and GRU models in Keras.",
    "result": "97.5% accuracy with the RNN and 97.3% with the CNN.",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "Comments",
          "label": "text"
        }
      ],
      "core": {
        "title": "Deep learning models",
        "sub": "CNN · LSTM · GRU"
      },
      "branch": null,
      "outputs": [
        {
          "text": "Toxicity labels",
          "label": "predicts"
        }
      ]
    }
  },
  {
    "id": "s3sync",
    "group": 2,
    "kind": "Millennium · Cloud framework",
    "title": "S3Sync",
    "summary": "Firm-wide log archival on AWS S3, searchable with Athena.",
    "steps": [
      "Team logs",
      "S3Sync",
      "AWS S3",
      "Athena search"
    ],
    "highlight": 1,
    "metric": "5 minutes",
    "metricCaption": "for any team to onboard, with zero code",
    "problem": "Millennium needed firm-wide log archival that any team could join and search.",
    "approach": "A firm-wide framework that archives logs to AWS S3 and makes them searchable with Athena.",
    "result": "Any team onboards in 5 minutes with zero code. Used by portfolio managers and tech teams, and earned a full-time offer.",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "Team logs",
          "label": "onboard"
        }
      ],
      "core": {
        "title": "S3Sync",
        "sub": "zero-code framework"
      },
      "branch": null,
      "outputs": [
        {
          "text": "AWS S3 archive",
          "label": "archives"
        },
        {
          "text": "Athena search",
          "label": "queries"
        }
      ]
    }
  },
  {
    "id": "azure",
    "group": 2,
    "kind": "Diebold Nixdorf · Cloud migration",
    "title": "Vynamic Insights on Azure",
    "summary": "Moved the product to Azure with an automated build and release pipeline.",
    "steps": [
      "Code",
      "CI/CD pipeline",
      "Azure",
      "New environment"
    ],
    "highlight": 1,
    "metric": "2 h → 30 min",
    "metricCaption": "to create a new environment",
    "problem": "Setting up an environment took about 2 hours.",
    "approach": "Migrated Vynamic Insights to Azure and managed the build and upgrade of its CI/CD pipeline.",
    "result": "New environments in 30 minutes instead of 2 hours, at 50% lower running cost.",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "Vynamic Insights code",
          "label": "commit"
        }
      ],
      "core": {
        "title": "CI/CD pipeline",
        "sub": "Git · MSBuild · Docker"
      },
      "branch": {
        "title": "Smoke and regression tests",
        "sub": "Selenium · SonarQube",
        "label": "gates"
      },
      "outputs": [
        {
          "text": "Azure environment",
          "label": "30 min"
        }
      ]
    }
  },
  {
    "id": "fend",
    "group": 2,
    "kind": "BCG DV Hacks · Hackathon agent",
    "title": "FendBend.ai",
    "summary": "AI agent for auto-insurance claims.",
    "steps": [
      "Claim photo",
      "Image recognition",
      "Chatbot agent",
      "Claim"
    ],
    "highlight": 2,
    "metric": "",
    "metricCaption": "",
    "problem": "",
    "approach": "An AI agent for auto-insurance claims, combining a chatbot with image recognition.",
    "result": "",
    "link": "https://github.com/Lakshmiaddepalli/dvHacks_autoclaim.ai",
    "diagram": {
      "inputs": [
        {
          "text": "Claim photo",
          "label": "image"
        },
        {
          "text": "Customer chat",
          "label": "text"
        }
      ],
      "core": {
        "title": "FendBend.ai agent",
        "sub": "claims chatbot"
      },
      "branch": {
        "title": "Image recognition + NLP",
        "sub": "cloud services",
        "label": "calls"
      },
      "outputs": [
        {
          "text": "Insurance claim",
          "label": "files"
        }
      ]
    }
  }
];

export const PROFILE = {
  name: "Sree Lakshmi Addepalli",
  pronouns: "she/her",
  title: "Senior AI Engineer",
  headline: "I build AI agents that work on real enterprise data.",
  about: [
    "At Yahoo I lead work on Context AI Copilot, an LLM agent that answers questions about Yahoo's data from the trusted enterprise catalog, and own the agentic engineering track of the company-wide Agentic Development Program. Before that I built cloud and data infrastructure at Millennium and Diebold Nixdorf.",
    "I care about agents that are grounded, measurable and safe, and about bringing more women into AI engineering.",
  ],
  links: {
    linkedin: "https://www.linkedin.com/in/sree-lakshmi-addepalli/",
    github: "https://github.com/Lakshmiaddepalli",
  },
  glance: [
    { value: "8+ years", caption: "Building software, from banking and hedge-fund infrastructure to AI agents" },
    { value: "4 companies", caption: "Yahoo, Credit Suisse, Millennium and Diebold Nixdorf" },
    { value: "15 projects", caption: "Agents, platforms and research, each with its own results below" },
    { value: "2 AI awards", caption: "Best Use of Yahoo AI 2026 and Coolest Learning Award 2025" },
    { value: "14,752", caption: "Followers on LinkedIn" },
  ],
  groups: [
    { title: "At Yahoo", caption: "Agents, developer tooling and data platforms · 2022 – present" },
    { title: "At NYU Courant", caption: "Research and course projects · 2018 – 2020" },
    { title: "Earlier roles and hackathons", caption: "Millennium, Diebold Nixdorf and BCG DV Hacks" },
  ],
  experience: [
    { dates: "2022 – Present", org: "Yahoo", role: "Senior Software AI Engineer", note: "Context AI Copilot, the agentic engineering track, Airflow Cloud Commons.", current: true },
    { dates: "May 2022 – Sep 2022", org: "Credit Suisse", role: "Software Engineer", note: "Quant risk data calculation platform, with the London quant team." },
    { dates: "2020 – 2022", org: "Millennium", role: "Software Engineer", note: "Elasticsearch high availability, self-healing Jenkins CI on AWS, security alerting. Joined after a 2019 internship." },
    { dates: "2018 – 2020", org: "NYU Courant", role: "MS in Computer Science", note: "Graduate teaching assistant for Big Data Application Development." },
    { dates: "2016 – 2018", org: "Diebold Nixdorf", role: "Software Engineer II", note: "Azure migration, CI/CD and ATM analytics for Vynamic Insights." },
  ],
  skills: [
    { area: "Agentic AI", items: "AI agents, multi-agent systems, MCP, tool use, agent evaluation" },
    { area: "Context engineering", items: "RAG, enterprise catalogs, lineage, knowledge graphs" },
    { area: "AI developer tools", items: "Claude Code, Cursor, GitHub Copilot, spec-driven workflows" },
    { area: "Data and cloud platforms", items: "Airflow, Spark, BigQuery, AWS, GCP, Azure" },
  ],
  sections: [
    { id: "open-source", title: "Open source", items: [
      { text: "microsoft/PyRIT #438, merged: TDC23 red-teaming dataset (+1,804 lines) for testing GenAI systems", href: "https://github.com/microsoft/PyRIT/pull/438" },
      { text: "Atcold/NYU-DLSP20 #133, merged: documentation fix", href: "https://github.com/Atcold/NYU-DLSP20/pull/133" },
      { text: "Contributing next to the MCP Python SDK, DataHub MCP server and Apache Airflow AI provider" },
    ] },
    { id: "awards", title: "Awards", items: [
      { text: "Best Use of Yahoo AI, company-wide AI hackathon, May 2026" },
      { text: "Coolest Learning Award, CTO Innovation Day, Dec 2025" },
      { text: "Full scholarship to Grace Hopper Celebration 2024" },
      { text: "Women in Computer Vision sponsorship for CVPR 2021" },
      { text: "Selected as 1 of 40 interns at Millennium" },
      { text: "Best Team in Software Development, IDC Mumbai, 2017" },
    ] },
    { id: "community", title: "Community", items: [
      { text: "Airflow Summit 2025: 1 of 5 volunteers selected" },
      { text: "Grace Hopper Celebration 2025 proposal reviewer" },
      { text: "VTHacks 12 judge, Virginia Tech, 2024" },
      { text: "Grace Hopper Open Source Day mentor, 2023" },
      { text: "Coursera community mentor, AngularJS course, 2017" },
    ] },
    { id: "conferences", title: "Conferences", items: [
      { text: "AWS re:Invent 2026, Las Vegas" },
      { text: "Microsoft Ignite 2026" },
      { text: "Data + AI Summit 2026, San Francisco" },
      { text: "Google Cloud Next 2026, Las Vegas" },
      { text: "Nvidia GTC 2026, San Jose" },
      { text: "Airflow Summit 2025, Seattle" },
    ] },
    { id: "certifications", title: "Certifications", items: [
      { text: "Transformer Models and BERT Model, Google Cloud, 2023" },
      { text: "Attention Mechanism, Google Cloud, 2023" },
      { text: "Encoder-Decoder Architecture, Google Cloud, 2023" },
      { text: "Create Image Captioning Models, Google Cloud, 2023" },
      { text: "Introduction to Generative AI Studio, Google Cloud, 2023" },
    ] },
    { id: "education", title: "Education and publication", items: [
      { text: "MS in Computer Science, NYU Courant, 2018 – 2020" },
      { text: "BE in Computer Engineering, University of Mumbai, 2012 – 2016" },
      { text: "IJCA 2016 paper: customer satisfaction and product recommendation framework for e-commerce", href: "https://www.ijcaonline.org/research/volume138/number3/addepalli-2016-ijca-908757.pdf" },
    ] },
  ],
  // Add recommendations here once the people quoted have agreed to appear on the site:
  // { quote: "...", name: "...", role: "..." }
  testimonials: [],
  projects: PROJECTS,
};
