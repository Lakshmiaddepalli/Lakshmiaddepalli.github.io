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
    "id": "vqa",
    "group": 1,
    "kind": "Research survey",
    "title": "Visual question answering survey",
    "summary": "Surveyed and compared visual question answering systems, from baselines to state of the art.",
    "steps": [
      "Image + question",
      "CNN",
      "LSTM + attention",
      "Answer"
    ],
    "highlight": 2,
    "metric": "",
    "metricCaption": "",
    "problem": "",
    "approach": "A survey at the intersection of computer vision, NLP and deep learning, comparing CNN, LSTM and attention-based models.",
    "result": "",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "Image",
          "label": "sees"
        },
        {
          "text": "Question",
          "label": "asks"
        }
      ],
      "core": {
        "title": "VQA systems",
        "sub": "CNNs · LSTMs · attention"
      },
      "branch": null,
      "outputs": [
        {
          "text": "Answer",
          "label": "answers"
        }
      ]
    }
  },
  {
    "id": "nlp",
    "group": 1,
    "kind": "NLP",
    "title": "POS tagger and named entity recognizer",
    "summary": "A part-of-speech tagger and an end-to-end named entity recognizer.",
    "steps": [
      "Text",
      "HMM + Viterbi",
      "Maximum Entropy",
      "Tags + entities"
    ],
    "highlight": 1,
    "metric": "",
    "metricCaption": "",
    "problem": "",
    "approach": "Part-of-speech tagging with Viterbi over Hidden Markov Models, handling unknown words via hapax legomena. Named entity recognition with a Maximum Entropy classifier, boosted with word embeddings and k-means binarization.",
    "result": "",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "Text",
          "label": "reads"
        }
      ],
      "core": {
        "title": "Tagger + recognizer",
        "sub": "HMM Viterbi · Maximum Entropy"
      },
      "branch": {
        "title": "Word embeddings",
        "sub": "k-means binarization",
        "label": "features"
      },
      "outputs": [
        {
          "text": "Part-of-speech tags",
          "label": "tags"
        },
        {
          "text": "Named entities",
          "label": "finds"
        }
      ]
    }
  },
  {
    "id": "cv",
    "group": 1,
    "kind": "Computer vision",
    "title": "Image classifiers in PyTorch",
    "summary": "Three image classifiers: MNIST digits, CIFAR-10 and German traffic signs.",
    "steps": [
      "Images",
      "Augmentation",
      "CNN / STN",
      "Class"
    ],
    "highlight": 2,
    "metric": "",
    "metricCaption": "",
    "problem": "",
    "approach": "CNNs for MNIST digits and CIFAR-10, and a Spatial Transformer Network with data augmentation for German Traffic Sign Recognition (GTSRB).",
    "result": "",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "MNIST + CIFAR-10",
          "label": "trains on"
        },
        {
          "text": "Traffic signs (GTSRB)",
          "label": "trains on"
        }
      ],
      "core": {
        "title": "Image classifiers",
        "sub": "CNNs in PyTorch"
      },
      "branch": {
        "title": "Spatial Transformer Network",
        "sub": "with data augmentation",
        "label": "traffic signs"
      },
      "outputs": [
        {
          "text": "Predicted class",
          "label": "predicts"
        }
      ]
    }
  },
  {
    "id": "hpml",
    "group": 1,
    "kind": "High performance ML",
    "title": "Multi-GPU deep learning training",
    "summary": "Scaled deep learning training across multiple GPUs.",
    "steps": [
      "CIFAR data",
      "Distributed SGD",
      "Multiple GPUs",
      "Profiling"
    ],
    "highlight": 1,
    "metric": "",
    "metricCaption": "",
    "problem": "",
    "approach": "Distributed SGD on a multi-GPU setup with CIFAR, profiling the impact of hyperparameters with PyTorch parallel frameworks, CUDA and cuDNN.",
    "result": "",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "CIFAR dataset",
          "label": "trains on"
        }
      ],
      "core": {
        "title": "Distributed SGD",
        "sub": "PyTorch parallel frameworks"
      },
      "branch": {
        "title": "Multi-GPU setup",
        "sub": "CUDA · cuDNN",
        "label": "runs on"
      },
      "outputs": [
        {
          "text": "Trained model",
          "label": "trains"
        },
        {
          "text": "Hyperparameter profile",
          "label": "profiles"
        }
      ]
    }
  },
  {
    "id": "rcc",
    "group": 1,
    "kind": "Distributed systems",
    "title": "Replicated distributed database",
    "summary": "A replicated distributed database built from scratch in Python.",
    "steps": [
      "Transactions",
      "Concurrency control",
      "Replication",
      "Recovery"
    ],
    "highlight": 1,
    "metric": "",
    "metricCaption": "",
    "problem": "",
    "approach": "Multi-version concurrency control, deadlock detection, replication and failure recovery, in object-oriented Python.",
    "result": "",
    "link": "",
    "diagram": {
      "inputs": [
        {
          "text": "Transactions",
          "label": "submits"
        }
      ],
      "core": {
        "title": "Replicated database",
        "sub": "multi-version concurrency control"
      },
      "branch": {
        "title": "Replicas",
        "sub": "replication and failure recovery",
        "label": "replicates"
      },
      "outputs": [
        {
          "text": "Committed transactions",
          "label": "commits"
        },
        {
          "text": "Deadlocks detected",
          "label": "detects"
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
  location: "San Francisco Bay Area",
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
    { value: "20 projects", caption: "Agents, platforms and research, each with its own results below" },
    { value: "2 AI awards", caption: "Best Use of Yahoo AI 2026 and Coolest Learning Award 2025" },
    { value: "14,753", caption: "Followers on LinkedIn" },
  ],
  groups: [
    { title: "At Yahoo", caption: "Agents, developer tooling and data platforms · 2022 – present" },
    { title: "At NYU Courant", caption: "Research and course projects in AI, vision, NLP and systems · 2018 – 2020" },
    { title: "Earlier roles and hackathons", caption: "Millennium, Diebold Nixdorf and BCG DV Hacks" },
  ],
  experience: [
    { dates: "2022 – Present", org: "Yahoo", role: "Senior Software AI Engineer", note: "Context AI Copilot, the agentic engineering track and its harness used by ~14 teams, Airflow Cloud Commons, and the multi-cloud migration of Yahoo's identity and access app.", current: true },
    { dates: "Oct 2024 – Present", org: "Open source", role: "Contributor", note: "GenAI safety and agent infrastructure: Microsoft PyRIT (merged), NYU Deep Learning course materials (merged)." },
    { dates: "May 2022 – Sep 2022", org: "Credit Suisse", role: "Software Engineer", note: "Quant risk data calculation platform, with the London quant team." },
    { dates: "2020 – 2022", org: "Millennium", role: "Software Engineer", note: "Elasticsearch high availability through data-center outages, self-healing Jenkins CI on AWS, real-time security alerting, Datadog and Chef across hundreds of servers." },
    { dates: "2019 – 2020", org: "NYU Courant", role: "Graduate Teaching Assistant", note: "Big Data Application Development with Prof. Suzanne McIntosh: Spark, Scala and PySpark projects on real datasets." },
    { dates: "Jun 2019 – Aug 2019", org: "Millennium", role: "Software Engineer Intern", note: "Built S3Sync, firm-wide log archival on AWS S3. Selected as 1 of 40 interns; earned a full-time return offer." },
    { dates: "Jan 2019 – Aug 2019", org: "NYU Graduate School of Arts and Science", role: "Graduate Student Assistant (Webmaster)", note: "Ran the NYU Linguistics Department website." },
    { dates: "Jan 2018", org: "Indian Institute of Management, Lucknow", role: "Data Science Intern (ML)", note: "Predicted BigMart item sales with Random Forest and linear regression in R; analysed Harvard Business School cases." },
    { dates: "2016 – 2018", org: "Diebold Nixdorf", role: "Software Engineer II", note: "Azure migration, CI/CD built single-handedly, and ETL and streaming analytics on ATM logs for Vynamic Insights." },
    { dates: "Jun 2015 – Jul 2015", org: "Jio", role: "Data Engineer Intern", note: "SAP BusinessObjects dashboards on sales drivers for the 4G service." },
  ],
  skills: [
    { area: "Agentic AI", items: "AI agents, agentic AI development, multi-agent systems, Model Context Protocol (MCP), tool use, prompt engineering, agent evaluation" },
    { area: "LLMs and generative AI", items: "Large language models, generative AI, retrieval-augmented generation (RAG), context engineering, LLM evaluation, AI safety and red-teaming, responsible AI" },
    { area: "Machine learning", items: "Deep learning, PyTorch, natural language processing, transformers and BERT, attention, encoder-decoder models, computer vision, image captioning, statistics" },
    { area: "AI developer tools", items: "Claude Code, Cursor, GitHub Copilot, spec-driven workflows" },
    { area: "Data platforms", items: "Apache Airflow (Cloud Composer, MWAA), Apache Spark, Spark Streaming, Spark SQL, Flink, Hadoop, MapReduce, Hive, Pig, Oozie, ZooKeeper, HDFS, BigQuery, Dataflow, Dataproc, EMR, ETL, DataHub, Cloud Spanner" },
    { area: "Cloud and infrastructure", items: "AWS, Google Cloud, Azure, Kubernetes, Docker, Rancher, Terraform, Jenkins, TeamCity, Datadog, Opsgenie, monitoring and logging, cloud security, cloud storage, DevOps, microservices, distributed systems" },
    { area: "Languages", items: "Python, Java, Scala, C#, C, C++, JavaScript, Node.js, .NET, PowerShell, AngularJS" },
    { area: "Software engineering", items: "Software design, algorithms, databases, testing, debugging, version control (Git), agile, research and scientific papers, FinTech, information systems, RapidMiner, Smartsheet" },
    { area: "Working with people", items: "Leadership, management, team building, organization, presentations, storytelling, customer interaction" },
  ],
  sections: [
    { id: "open-source", title: "Open source", items: [
      { text: "microsoft/PyRIT #438, merged: TDC23 red-teaming dataset (+1,804 lines) for testing GenAI systems", href: "https://github.com/microsoft/PyRIT/pull/438" },
      { text: "Atcold/NYU-DLSP20 #133, merged: documentation fix", href: "https://github.com/Atcold/NYU-DLSP20/pull/133" },
      { text: "Contributing next to the MCP Python SDK, DataHub MCP server and Apache Airflow AI provider" },
    ] },
    { id: "awards", title: "Awards", items: [
      { text: "Best Use of Yahoo AI, Rising ERG AI Hackathon, May 2026" },
      { text: "Coolest Learning Award, Central Tech CTO Innovation Day, Dec 2025" },
      { text: "Full scholarship to Grace Hopper Celebration 2024, representing Yahoo" },
      { text: "GenAI Megathon 2023: LLM backend for Product Review Hub, demoed to Yahoo Search leadership" },
      { text: "Women in Computer Vision sponsorship for CVPR 2021" },
      { text: "Selected as 1 of 40 interns at Millennium, 2019" },
      { text: "Facebook × Udacity PyTorch Scholar, 2018" },
      { text: "Hackathon runner-up across Diebold Nixdorf sites, 2018" },
      { text: "Best Team in Software Development, IDC Mumbai, and Certificate of Appreciation, Diebold Nixdorf, 2017" },
      { text: "Best Technical Paper, 1st place twice, CSI-VESIT 2014 and 2015" },
      { text: "INSPIRE Scholarship, Government of India: top 1% of the Maharashtra State Board" },
      { text: "Techtrix technical event winner, ISTE, 2014" },
      { text: "ISTE project competition runner-up for an RFID library system, 2014" },
    ] },
    { id: "community", title: "Community", items: [
      { text: "Airflow Summit 2025, Seattle: 1 of 5 volunteers selected" },
      { text: "Grace Hopper Celebration 2025 technical proposal reviewer" },
      { text: "VTHacks 12 judge, Virginia Tech, 2024" },
      { text: "Women in Data Science (WiDS) Worldwide member, 2024 – present" },
      { text: "Grace Hopper Open Source Day mentor, 2023" },
      { text: "Website developer for Indian Women in Computing, 2020 – present", href: "https://www.indianwic.org/our-team" },
      { text: "Hopper volunteer, virtual Grace Hopper Celebration 2020" },
      { text: "Coursera community mentor, Johns Hopkins AngularJS course, 2017" },
      { text: "JPMorgan Code for Good 2015: site-monitoring prototype for Happy Hearts Foundation" },
    ] },
    { id: "conferences", title: "Conferences", items: [
      { text: "AWS re:Invent 2026, Las Vegas: agentic AI on AWS, Bedrock, data platforms at scale" },
      { text: "Microsoft Ignite 2026: AI agents, developer tooling, enterprise AI adoption" },
      { text: "Data + AI Summit 2026, San Francisco: agents on enterprise data, AI/ML infrastructure" },
      { text: "Google Cloud Next 2026, Las Vegas: generative AI apps and agents on GCP" },
      { text: "Nvidia GTC 2026, San Jose: LLMs and GPU-accelerated production AI" },
      { text: "Airflow Summit 2025, Seattle" },
      { text: "Grace Hopper Celebration 2024, Philadelphia" },
      { text: "CVPR 2021" },
    ] },
    { id: "certifications", title: "Certifications", items: [
      { text: "Transformer Models and BERT Model, Google Cloud, 2023" },
      { text: "Attention Mechanism, Google Cloud, 2023" },
      { text: "Encoder-Decoder Architecture, Google Cloud, 2023" },
      { text: "Create Image Captioning Models, Google Cloud, 2023" },
      { text: "Introduction to Generative AI Studio, Google Cloud, 2023" },
    ] },
    { id: "education", title: "Education and publication", items: [
      { text: "MS in Computer Science (Artificial Intelligence and Big Data), NYU Courant, 2018 – 2020 · GPA 3.67" },
      { text: "BE in Computer Engineering, University of Mumbai (VESIT), 2012 – 2016 · top 10% of the department" },
      { text: "IJCA 2016 paper, published as an undergraduate and later cited in IEEE research", href: "https://www.ijcaonline.org/research/volume138/number3/addepalli-2016-ijca-908757.pdf" },
      { text: "HSC Science, Pace Junior Science College, 2010 – 2012 · 88.5%" },
      { text: "CBSE Class 10, Apeejay School, 2000 – 2010 · CGPA 10/10 (95.2%)" },
    ] },
    { id: "beyond-work", title: "Beyond work", items: [
      { text: "UNICEF USA: recurring supporter since 2019" },
      { text: "Milaap: contributed to food and medical-care campaigns, 2017" },
      { text: "Swachh Bharat cleanup drive volunteer with VESIT's Social Responsibility Team, 2015" },
      { text: "Captained the college throwball team to two straight Sphurti titles" },
      { text: "Handball: national-level winner at the CBSE meet" },
      { text: "CSI, IEEE and ISTE member; Bitcoin article published in the ISTE technical magazine" },
    ] },
  ],
  // Add recommendations here once the people quoted have agreed to appear on the site:
  // { quote: "...", name: "...", role: "..." }
  testimonials: [],
  projects: PROJECTS,
};
