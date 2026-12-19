/* Updated 18 December 2026. Bibliographic data checked against original papers. */
// Group new papers by submission year. Set venue_year when the conference is in a different year.
window.SC_RESEARCH = {
  "updated": "2026-12-18",
  "papers": [
    {
      "id": "cbmllm",
      "short": "Concept Bottleneck MLLM",
      "year": 2026,
      "venue": "arXiv",
      "topic": "vision-language",
      "image": "images/cbmllm-overview.png",
      "alt": "A puppy, frisbee and basket illustrate how concept tokens link regions to words in the caption.",
      "recognition": "",
      "title": "Concept Bottleneck Multimodal LLM",
      "authors": "Balaji Darur, Kabir Jamadar, Sanjoy Chowdhury, Ponnurangam Kumaraguru",
      "summary": "CBMLLM uses the same concept token to locate each object and describe it, so readers can inspect which region supports each phrase in a caption.",
      "primary": "https://arxiv.org/abs/2612.06589",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2612.06589"
        },
        {
          "label": "PDF",
          "url": "https://arxiv.org/pdf/2612.06589"
        }
      ],
      "topic_label": "Integrating Vision-Language",
      "presentations": [],
      "status": "Under review"
    },
    {
      "id": "affectedit",
      "short": "AffectEdit",
      "year": 2026,
      "venue": "arXiv",
      "topic": "generation",
      "image": "images/affectedit-overview.png",
      "alt": "AffectEdit compares how metrics score an unchanged image, a successful edit and a replacement scene.",
      "recognition": "",
      "title": "AffectEdit: What Should an Affective Image Editing Metric Measure?",
      "authors": "Kilichbek Haydarov, Digbalay Bose, Sanjoy Chowdhury, Sayan Nag, Mohamed Elhoseiny",
      "summary": "We collected human ratings for 1,406 image edits to test whether metrics reward a change in emotion while preserving the original scene.",
      "primary": "https://arxiv.org/abs/2612.28798",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2612.28798"
        },
        {
          "label": "PDF",
          "url": "https://arxiv.org/pdf/2612.28798"
        }
      ],
      "topic_label": "Cross-modal Generation",
      "presentations": [],
      "status": "Under review"
    },
    {
      "id": "judgemix",
      "short": "JudgeMix",
      "year": 2026,
      "venue": "arXiv",
      "topic": "agents",
      "image": "images/judgemix-overview.png",
      "alt": "JudgeMix uses step-by-step evaluations to choose between agent and expert actions and weight the training examples.",
      "recognition": "",
      "title": "JudgeMix: Judge-Guided Mixed-Rollout Data Synthesis for LLM Agents",
      "authors": "Cheng-Yu Hsieh, Ting-Yao Hu, Sanjoy Chowdhury, Fatih Ilhan, Oncel Tuzel, Raviteja Vemulapalli",
      "summary": "A judge checks each action an agent proposes, calls on an expert when the agent struggles, and adjusts how much each step contributes to training.",
      "primary": "https://arxiv.org/abs/2611.16174",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2611.16174"
        },
        {
          "label": "PDF",
          "url": "https://arxiv.org/pdf/2611.16174"
        }
      ],
      "topic_label": "Agents & Efficient Reasoning",
      "presentations": [],
      "status": "Under review"
    },
    {
      "id": "moe-routing",
      "short": "MoE expert selection",
      "year": 2026,
      "venue_year": 2027,
      "venue": "ICLR",
      "topic": "agents",
      "image": "images/moe-routing-overview.png",
      "recognition": "",
      "title": "Structuring MoE Expert Selection for Agentic Reinforcement Learning",
      "authors": "Bolian Li, Ting-Yao Hu, Cheng-Yu Hsieh, Sanjoy Chowdhury, Oncel Tuzel, Raviteja Vemulapalli",
      "summary": "We align a mixture-of-experts model\u2019s routing decisions with the operations an agent performs across turns, such as reading or updating a record.",
      "primary": "https://arxiv.org/abs/2610.07332",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2610.07332"
        }
      ],
      "topic_label": "Agents & Efficient Reasoning",
      "presentations": []
    },
    {
      "id": "rltldr",
      "short": "RLTL;DR",
      "year": 2026,
      "venue_year": 2027,
      "venue": "ICLR",
      "topic": "agents",
      "image": "images/rltldr-overview.png",
      "recognition": "",
      "title": "RLTL;DR: Self-improvement by Internalizing Self-generated Feedback",
      "authors": "Michael Kirchhof, Eleonora Gualdoni, Andrew Szot, Khashayar Gatmiry, Aryo Lotfi, Abbas Kazerouni, Omar Attia, Sanjoy Chowdhury, Alexander Toshev",
      "summary": "After each failed attempt, the agent writes a short lesson from the verifier\u2019s feedback. Training helps it apply those lessons even when they are absent from the prompt.",
      "primary": "https://arxiv.org/abs/2609.37633",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2609.37633"
        },
        {
          "label": "Apple MLR",
          "url": "https://machinelearning.apple.com/research/rltl-dr-self-improvement"
        }
      ],
      "topic_label": "Agents & Efficient Reasoning",
      "presentations": []
    },
    {
      "id": "simulate",
      "short": "Simulate to Generalize",
      "year": 2026,
      "venue_year": 2027,
      "venue": "EACL",
      "topic": "agents",
      "image": "images/simulate-overview.png",
      "recognition": "",
      "title": "Simulate to Generalize: Scaling Stateful Supervision for API-calling Agents using LLM World Models",
      "authors": "Seanie Lee, Sanjoy Chowdhury, Chao Jiang, Cheng-Yu Hsieh, Ting-Yao Hu, Alexander T Toshev, Oncel Tuzel, Raviteja Vemulapalli",
      "summary": "Given API specifications, a language model simulates how each call changes the environment. The resulting trajectories train agents to use unfamiliar APIs.",
      "primary": "https://arxiv.org/abs/2607.16900",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2607.16900"
        },
        {
          "label": "Apple MLR",
          "url": "https://machinelearning.apple.com/research/environment-free"
        }
      ],
      "topic_label": "Agents & Efficient Reasoning",
      "presentations": [],
      "previous_title": "Environment-free Synthetic Data Generation for API-Calling Agents"
    },
    {
      "title": "AMUSE: Audio-Visual Benchmark and Alignment Framework for Agentic Multi-Speaker Understanding",
      "authors": "Sanjoy Chowdhury, Karren D. Yang, Xudong Liu, Fartash Faghri, Pavan Kumar Anasosalu Vasu, Oncel Tuzel, Dinesh Manocha, Chun-Liang Li, Raviteja Vemulapalli",
      "venue": "CVPR",
      "year": 2026,
      "image": "images/raft-revised.png",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2512.16250"
        }
      ],
      "id": "amuse",
      "short": "AMUSE",
      "topic": "understanding",
      "summary": "A benchmark for agentic multi-speaker understanding, paired with the RAFT alignment framework.",
      "recognition": "",
      "primary": "https://arxiv.org/abs/2512.16250",
      "topic_label": "Audio-Visual LLMs",
      "presentations": [
        {
          "label": "Research presentation \u00b7 Apple booth, CVPR 2026",
          "url": "https://machinelearning.apple.com/updates/apple-at-cvpr-2026"
        }
      ]
    },
    {
      "title": "Uncovering the Representation Geometry of Minimal Cores in Overcomplete Reasoning Traces",
      "authors": "Sanjoy Chowdhury, Dinesh Manocha",
      "venue": "arXiv",
      "year": 2026,
      "image": "images/reasoning_geometry.png",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2605.14358"
        }
      ],
      "id": "minimal-cores",
      "short": "Minimal cores",
      "topic": "agents",
      "summary": "Identifying the compact support within long reasoning traces and studying its representation geometry.",
      "recognition": "",
      "primary": "https://arxiv.org/abs/2605.14358",
      "topic_label": "Agents & Efficient Reasoning",
      "presentations": []
    },
    {
      "id": "agent-survey",
      "short": "Agentic frameworks",
      "year": 2026,
      "venue": "TMLR",
      "topic": "agents",
      "image": "images/agent-survey-overview.png",
      "recognition": "",
      "title": "A Survey on Foundations and Frontiers of Multimodal Agentic Frameworks: Techniques and Applications",
      "authors": "Neel Mokaria, Rishie Raj, Dheeraj Baiju, Xiaoqian Shen, Shraman Pramanick, Kevin Qinghong Lin, Arda Senocak, Mike Zheng Shou, Philip Torr, Mohamed Elhoseiny, Yapeng Tian, Ruohan Gao, Salman Khan, Sayan Nag, Sanjoy Chowdhury, Dinesh Manocha",
      "summary": "A survey of the techniques, applications, and open challenges in multimodal agentic frameworks.",
      "primary": "https://openreview.net/pdf?id=eaVoaI7f8v",
      "links": [
        {
          "label": "Paper",
          "url": "https://openreview.net/pdf?id=eaVoaI7f8v"
        },
        {
          "label": "arXiv",
          "url": "https://arxiv.org/abs/2608.20379"
        },
        {
          "label": "TMLR listing",
          "url": "https://jmlr.org/tmlr/papers/"
        },
        {
          "label": "GitHub",
          "url": "https://github.com/rishieraj/awesome-multimodal-agents",
          "stars": 3
        }
      ],
      "topic_label": "Agents & Efficient Reasoning",
      "presentations": []
    },
    {
      "title": "MAGNET: A Multi-agent Framework for Finding Audio-Visual Needles by Reasoning over Multi-Video Haystacks",
      "authors": "Sanjoy Chowdhury, Mohamed Elmoghany, Yohan Abeysinghe, Junjie Fei, Sayan Nag, Salman Khan, Mohamed Elhoseiny, Dinesh Manocha",
      "venue": "NeurIPS",
      "year": 2025,
      "image": "images/magnet.png",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2506.07016"
        },
        {
          "label": "Project Page",
          "url": "https://schowdhury671.github.io/magnet_project/"
        },
        {
          "label": "Poster",
          "url": "https://drive.google.com/file/d/1n4EmoJUpRjtTF0mV1Hl_Avb84ddnOs6o/view?usp=sharing"
        },
        {
          "label": "Huggingface",
          "url": "https://huggingface.co/datasets/elmoghany/Videos-Dataset-For-LLMs-RAG-That-Require-Audio-Vidoes-And-Text/"
        },
        {
          "label": "Kaggle",
          "url": "https://www.kaggle.com/competitions/av-haystacks-answer-retrieval-from-multiple-videos/host/evaluation"
        },
        {
          "label": "Code",
          "url": "https://github.com/schowdhury671/magnet",
          "stars": 4
        }
      ],
      "id": "magnet",
      "short": "MAGNET",
      "topic": "agents",
      "summary": "Multi-agent retrieval and reasoning over audio-visual evidence distributed across multiple videos.",
      "recognition": "",
      "primary": "https://arxiv.org/abs/2506.07016",
      "topic_label": "Agents & Efficient Reasoning",
      "presentations": []
    },
    {
      "title": "AURELIA: Test-time Reasoning Distillation in Audio-Visual LLMs",
      "authors": "Sanjoy Chowdhury*, Hanan Gani*, Nishit Anand, Sayan Nag, Ruohan Gao, Mohamed Elhoseiny, Salman Khan, Dinesh Manocha",
      "venue": "ICCV",
      "year": 2025,
      "image": "images/aurelia.png",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2503.23219"
        },
        {
          "label": "Project Page",
          "url": "https://schowdhury671.github.io/aurelia_project/"
        },
        {
          "label": "Code",
          "url": "https://github.com/schowdhury671/aurelia",
          "stars": 13
        }
      ],
      "id": "aurelia",
      "short": "AURELIA",
      "topic": "understanding",
      "summary": "An actor\u2013critic framework for structured audio-visual reasoning at test time, alongside AVReasonBench.",
      "recognition": "",
      "primary": "https://arxiv.org/abs/2503.23219",
      "topic_label": "Audio-Visual LLMs",
      "presentations": [
        {
          "label": "Invited presentation \u00b7 CLVL, ICCV 2025",
          "url": "https://iccv-clvl.github.io/2025/"
        },
        {
          "label": "Invited presentation \u00b7 AVGenL, ICCV 2025",
          "url": "https://avgen123.github.io/iccv25.html"
        }
      ]
    },
    {
      "title": "AVTrustBench: Assessing and Enhancing Reliability and Robustness in Audio-Visual LLMs",
      "authors": "Sanjoy Chowdhury*, Sayan Nag*, Subhrajyoti Dasgupta, Yaoting Wang, Mohamed Elhoseiny, Ruohan Gao, Dinesh Manocha",
      "venue": "ICCV",
      "year": 2025,
      "image": "images/avtrustbench_teaser.jpg",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2501.02135"
        },
        {
          "label": "Project Page",
          "url": "https://schowdhury671.github.io/avtrustbench_project/"
        },
        {
          "label": "Code",
          "url": "https://github.com/schowdhury671/avtrustbench-",
          "stars": 4
        }
      ],
      "id": "avtrustbench",
      "short": "AVTrustBench",
      "topic": "understanding",
      "summary": "Evaluating audio-visual reliability under adversarial attacks, compositional reasoning, and modality-specific dependencies.",
      "recognition": "",
      "primary": "https://arxiv.org/abs/2501.02135",
      "topic_label": "Audio-Visual LLMs",
      "presentations": []
    },
    {
      "title": "EgoAdapt: Adaptive Multisensory Distillation and Policy Learning for Efficient Egocentric Perception",
      "authors": "Sanjoy Chowdhury, Subrata Biswas, Sayan Nag, Tushar Nagarajan, Calvin Murdock, Ishwarya Ananthabhotla, Yijun Qian, Vamsi Krishna Ithapu, Dinesh Manocha, Ruohan Gao",
      "venue": "ICCV",
      "year": 2025,
      "image": "images/egoadapt_teaser.png",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2506.21080"
        },
        {
          "label": "Project Page",
          "url": "https://schowdhury671.github.io/egoadapt_project/"
        },
        {
          "label": "Code",
          "url": "https://github.com/schowdhury671/EgoAdapt",
          "stars": 5
        }
      ],
      "id": "egoadapt",
      "short": "EgoAdapt",
      "topic": "representation",
      "summary": "Adaptive multisensory distillation and policy learning for efficient egocentric perception.",
      "recognition": "",
      "primary": "https://arxiv.org/abs/2506.21080",
      "topic_label": "Audio-Visual Representation Learning",
      "presentations": [
        {
          "label": "Oral presentation \u00b7 BinEgo-360\u00b0, ICCV 2025",
          "url": "https://x360dataset.github.io/BinEgo-360/#programme"
        },
        {
          "label": "Invited talk \u00b7 NYC Computer Vision Day, NYU 2025",
          "url": "https://cs.nyu.edu/~fouhey/NYCVision2025/"
        }
      ]
    },
    {
      "id": "aura",
      "short": "AURA",
      "year": 2025,
      "venue": "arXiv",
      "topic": "understanding",
      "image": "images/aura-overview.png",
      "recognition": "",
      "title": "AURA: A Fine-Grained Benchmark and Decomposed Metric for Audio-Visual Reasoning",
      "authors": "Siminfar Samakoush Galougah, Rishie Raj, Sanjoy Chowdhury, Sayan Nag, Ramani Duraiswami",
      "summary": "Evaluating audio-visual reasoning traces by separating factual consistency from the validity of core inferences.",
      "primary": "https://arxiv.org/abs/2508.07470",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2508.07470"
        },
        {
          "label": "Project",
          "url": "https://rishieraj.github.io/aura-project-page/"
        }
      ],
      "topic_label": "Audio-Visual LLMs",
      "presentations": []
    },
    {
      "title": "Meerkat: Audio-Visual Large Language Model for Grounding in Space and Time",
      "authors": "Sanjoy Chowdhury*, Sayan Nag*, Subhrajyoti Dasgupta*, Jun Chen, Mohamed Elhoseiny, Ruohan Gao, Dinesh Manocha",
      "venue": "ECCV",
      "year": 2024,
      "image": "images/meerkat_overview.png",
      "links": [
        {
          "label": "Paper",
          "url": "https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/08071.pdf"
        },
        {
          "label": "Project Page",
          "url": "https://schowdhury671.github.io/meerkat_project/"
        },
        {
          "label": "Poster",
          "url": "https://drive.google.com/file/d/1P0thVIrkMjwRttn1oKBX_X6owiTQ3GR-/view?usp=sharing"
        },
        {
          "label": "Video",
          "url": "https://youtu.be/gLFf6hxIj7k"
        },
        {
          "label": "Dataset",
          "url": "https://umd0-my.sharepoint.com/:f:/r/personal/sanjoyc_umd_edu/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fsanjoyc%5Fumd%5Fedu%2FDocuments%2FAVFIT%20dataset&share=cgrMcPEVIIObTbgVsBxAd461EgUCqok1nPIVLX1kMH4foLKB6g"
        },
        {
          "label": "Code",
          "url": "https://github.com/schowdhury671/meerkat/tree/main",
          "stars": 36
        }
      ],
      "id": "meerkat",
      "short": "Meerkat",
      "topic": "understanding",
      "summary": "Fine-grained audio-visual grounding in space and time through modality alignment and instruction tuning.",
      "recognition": "",
      "primary": "https://www.ecva.net/papers/eccv_2024/papers_ECCV/papers/08071.pdf",
      "topic_label": "Audio-Visual LLMs",
      "presentations": [
        {
          "label": "Invited talk \u00b7 AVGenL, ECCV 2024",
          "url": "https://avgen123.github.io/"
        }
      ]
    },
    {
      "title": "Towards Determining Perceived Human Intent for Multimodal Social Media Posts using The Theory of Reasoned Action",
      "authors": "Trisha Mittal, Sanjoy Chowdhury, Pooja Guhan, Snikhita Chelluri, Dinesh Manocha",
      "venue": "Scientific Reports",
      "year": 2024,
      "image": "images/intent-o-meter.png",
      "links": [
        {
          "label": "Paper",
          "url": "https://www.nature.com/articles/s41598-024-60299-w.pdf"
        },
        {
          "label": "Dataset",
          "url": "https://drive.google.com/drive/folders/1hQ1pdsuqBmKJkQ-bTQXdKuU2TkazCtbh"
        }
      ],
      "id": "intent",
      "short": "Intent-o-meter",
      "topic": "vision-language",
      "summary": "Predicting perceived intent in multimodal social media posts using visual, textual, and psychological cues.",
      "recognition": "",
      "primary": "https://www.nature.com/articles/s41598-024-60299-w.pdf",
      "topic_label": "Integrating Vision-Language",
      "presentations": []
    },
    {
      "title": "ASPIRE: Language-Guided Data Augmentation for Improving Robustness Against Spurious Correlations",
      "authors": "Sreyan Ghosh*, Chandra Kiran Reddy Evuru*, Sonal Kumar, Utkarsh Tyagi, Sakshi Singh, Sanjoy Chowdhury, Dinesh Manocha",
      "venue": "ACL Findings",
      "year": 2024,
      "image": "images/aspire.png",
      "links": [
        {
          "label": "Paper",
          "url": "https://aclanthology.org/2024.findings-acl.22.pdf"
        },
        {
          "label": "Code",
          "url": "https://github.com/Sreyan88/ASPIRE",
          "stars": 0
        }
      ],
      "id": "aspire",
      "short": "ASPIRE",
      "topic": "vision-language",
      "summary": "Language-guided image augmentation to reduce dependence on spurious visual features.",
      "recognition": "",
      "primary": "https://aclanthology.org/2024.findings-acl.22.pdf",
      "topic_label": "Integrating Vision-Language",
      "presentations": []
    },
    {
      "title": "Can LLM\u2019s Generate Human-Like Wayfinding Instructions? Towards Platform-Agnostic Embodied Instruction Synthesis",
      "authors": "Vishnu Sashank Dorbala, Sanjoy Chowdhury, Dinesh Manocha",
      "venue": "NAACL",
      "year": 2024,
      "image": "images/llmnav.png",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2403.11487"
        }
      ],
      "id": "wayfinding",
      "short": "Wayfinding",
      "topic": "vision-language",
      "summary": "Generating platform-independent wayfinding instructions with in-context learning.",
      "recognition": "",
      "primary": "https://arxiv.org/abs/2403.11487",
      "topic_label": "Integrating Vision-Language",
      "presentations": []
    },
    {
      "title": "MeLFusion: Synthesizing Music from Image and Language Cues using Diffusion Models",
      "authors": "Sanjoy Chowdhury*, Sayan Nag*, Joseph KJ, Balaji Vasan Srinivasan, Dinesh Manocha",
      "venue": "CVPR",
      "year": 2024,
      "image": "images/melfusion-diagram.jpg",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2406.04673"
        },
        {
          "label": "Project Page",
          "url": "https://schowdhury671.github.io/melfusion_cvpr2024/"
        },
        {
          "label": "Poster",
          "url": "https://drive.google.com/file/d/1b_f-DFGWAQvL1ZbPX2gW_BJAweBm5xS-/view"
        },
        {
          "label": "Video",
          "url": "https://youtu.be/_CNJeiYwLsE?si=1QnqvgwbC6lq_86e"
        },
        {
          "label": "Dataset",
          "url": "https://umd0-my.sharepoint.com/:f:/r/personal/sanjoyc_umd_edu/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fsanjoyc%5Fumd%5Fedu%2FDocuments%2FMeLFusion%20datasets&share=cgqJOkRvUCGYTZRrmxvPlbAyEgUCPNQ71uxQSPkURJekRRQrVw"
        },
        {
          "label": "Code",
          "url": "https://github.com/schowdhury671/melfusion/tree/main",
          "stars": 59
        }
      ],
      "id": "melfusion",
      "short": "MeLFusion",
      "topic": "generation",
      "summary": "Synthesizing music from image and text cues with a diffusion model and visual synapses.",
      "recognition": "CVPR Highlight \u00b7 Top 2.8%",
      "primary": "https://arxiv.org/abs/2406.04673",
      "topic_label": "Cross-modal Generation",
      "presentations": [
        {
          "label": "Invited talk \u00b7 Sight and Sound, CVPR 2024",
          "url": "https://sightsound.org/"
        }
      ]
    },
    {
      "title": "APoLLo: Unified Adapter and Prompt Learning for Vision Language Models",
      "authors": "Sanjoy Chowdhury*, Sayan Nag*, Dinesh Manocha",
      "venue": "EMNLP",
      "year": 2023,
      "image": "images/apollo.jpg",
      "links": [
        {
          "label": "Paper",
          "url": "https://aclanthology.org/2023.emnlp-main.629.pdf"
        },
        {
          "label": "Project Page",
          "url": "https://gamma.umd.edu/pro/vision_language/apollo/"
        },
        {
          "label": "Poster",
          "url": "https://drive.google.com/file/d/1KiE_LZAvFEHREibZ4G9vTpMrCtk1UEt8/view?usp=sharing"
        },
        {
          "label": "Video",
          "url": "https://youtu.be/5OHwq3VCusA"
        },
        {
          "label": "Code",
          "url": "https://github.com/schowdhury671/APoLLo",
          "stars": 24
        }
      ],
      "id": "apollo",
      "short": "APoLLo",
      "topic": "vision-language",
      "summary": "Combining adapters and prompts to improve few-shot generalization in vision-language models.",
      "recognition": "",
      "primary": "https://aclanthology.org/2023.emnlp-main.629.pdf",
      "topic_label": "Integrating Vision-Language",
      "presentations": []
    },
    {
      "title": "AdVerb: Visually Guided Audio Dereverberation",
      "authors": "Sanjoy Chowdhury*, Sreyan Ghosh*, Subhrajyoti Dasgupta, Anton Ratnarajah, Utkarsh Tyagi, Dinesh Manocha",
      "venue": "ICCV",
      "year": 2023,
      "image": "images/adverb.png",
      "links": [
        {
          "label": "Paper",
          "url": "https://openaccess.thecvf.com/content/ICCV2023/papers/Chowdhury_AdVerb_Visually_Guided_Audio_Dereverberation_ICCV_2023_paper.pdf"
        },
        {
          "label": "Project Page",
          "url": "https://schowdhury671.github.io/adverb/"
        },
        {
          "label": "Video",
          "url": "https://www.youtube.com/watch?v=dZuR-pZ9uM0"
        },
        {
          "label": "Poster",
          "url": "https://drive.google.com/file/d/1mudcCl0UR9tehffOk-PKxKWDzCcRChIO/view"
        },
        {
          "label": "Code",
          "url": "https://github.com/Sreyan88/AdVerb-dereverb"
        }
      ],
      "id": "adverb",
      "short": "AdVerb",
      "topic": "generation",
      "summary": "Using visual context to help estimate clean audio from reverberant recordings.",
      "recognition": "",
      "primary": "https://openaccess.thecvf.com/content/ICCV2023/papers/Chowdhury_AdVerb_Visually_Guided_Audio_Dereverberation_ICCV_2023_paper.pdf",
      "topic_label": "Cross-modal Generation",
      "presentations": [
        {
          "label": "Invited talk \u00b7 AV4D, ICCV 2023",
          "url": "https://av4d.org/"
        }
      ]
    },
    {
      "title": "Measured Albedo in the Wild: Filling the Gap in Intrinsics Evaluation",
      "authors": "Jiaye Wu, Sanjoy Chowdhury, Hariharmano Shanmugaraja, David Jacobs, Soumyadip Sengupta",
      "venue": "ICCP",
      "year": 2023,
      "image": "images/iccp.png",
      "links": [
        {
          "label": "Paper",
          "url": "https://arxiv.org/abs/2306.15662"
        },
        {
          "label": "Project Page",
          "url": "https://measuredalbedo.github.io/"
        },
        {
          "label": "Dataset",
          "url": "https://umd.app.box.com/s/rzuzf12ooqnaxyojjgam09zctgp8fr2c"
        }
      ],
      "id": "maw",
      "short": "MAW",
      "topic": "photography",
      "summary": "A measured-albedo dataset and evaluation metrics for intrinsic image decomposition.",
      "recognition": "",
      "primary": "https://arxiv.org/abs/2306.15662",
      "topic_label": "Computational Photography",
      "presentations": []
    },
    {
      "title": "AudViSum: Self-Supervised Deep Reinforcement Learning for Diverse Audio-Visual Summary Generation",
      "authors": "Sanjoy Chowdhury*, Aditya P. Patra*, Subhrajyoti Dasgupta, Ujjwal Bhattacharya",
      "venue": "BMVC",
      "year": 2021,
      "image": "images/audViSum_bmvc.png",
      "links": [
        {
          "label": "Paper",
          "url": "https://www.bmvc2021-virtualconference.com/assets/papers/1430.pdf"
        },
        {
          "label": "Code",
          "url": "https://github.com/schowdhury671/AudViSum",
          "stars": 5
        },
        {
          "label": "Presentation",
          "url": "https://www.youtube.com/watch?v=Hier-zMWcc0"
        }
      ],
      "id": "audvisum",
      "short": "AudViSum",
      "topic": "representation",
      "summary": "Self-supervised reinforcement learning for diverse, informative audio-visual summaries.",
      "recognition": "",
      "primary": "https://www.bmvc2021-virtualconference.com/assets/papers/1430.pdf",
      "topic_label": "Audio-Visual Representation Learning",
      "presentations": []
    },
    {
      "title": "V-DESIRR: Very Fast Deep Embedded Single Image Reflection Removal",
      "authors": "B H Pawan Prasad, Green Rosh K S, Lokesh R B, Kaushik Mitra, Sanjoy Chowdhury",
      "venue": "ICCV",
      "year": 2021,
      "image": "images/rr_iccv.png",
      "links": [
        {
          "label": "Paper",
          "url": "https://openaccess.thecvf.com/content/ICCV2021/papers/Prasad_V-DESIRR_Very_Fast_Deep_Embedded_Single_Image_Reflection_Removal_ICCV_2021_paper.pdf"
        },
        {
          "label": "Code",
          "url": "https://github.com/ee19d005/vdesirr",
          "stars": 1
        }
      ],
      "id": "vdesirr",
      "short": "V-DESIRR",
      "topic": "photography",
      "summary": "A multi-scale architecture for fast single-image reflection removal.",
      "recognition": "",
      "primary": "https://openaccess.thecvf.com/content/ICCV2021/papers/Prasad_V-DESIRR_Very_Fast_Deep_Embedded_Single_Image_Reflection_Removal_ICCV_2021_paper.pdf",
      "topic_label": "Computational Photography",
      "presentations": []
    },
    {
      "title": "Listen to the Pixels",
      "authors": "Sanjoy Chowdhury, Subhrajyoti Dasgupta, Sudip Das, Ujjwal Bhattacharya",
      "venue": "ICIP",
      "year": 2021,
      "image": "images/audVi_coseg_icip.png",
      "links": [
        {
          "label": "Paper",
          "url": "https://ieeexplore.ieee.org/document/9506019"
        },
        {
          "label": "Code",
          "url": "https://github.com/schowdhury671/Audio-visual-joint-segmentation",
          "stars": 1
        },
        {
          "label": "Presentation",
          "url": "https://www.youtube.com/watch?v=xUwzSQaQ9oQ"
        }
      ],
      "id": "listen",
      "short": "Listen to Pixels",
      "topic": "representation",
      "summary": "Self-supervised joint audio-visual segmentation by exploiting correspondence between the modalities.",
      "recognition": "",
      "primary": "https://ieeexplore.ieee.org/document/9506019",
      "topic_label": "Audio-Visual Representation Learning",
      "presentations": []
    }
  ],
  "directions": [
    {
      "id": "agents",
      "label": "Agents & Efficient Reasoning",
      "lines": [
        "Agents & efficient",
        "reasoning"
      ],
      "period": "2025\u2013present",
      "color": "#507f65",
      "description": "At Apple, I work on efficient on-device agents and reasoning compression. How can an agent learn from a mistake? RLTL;DR teaches agents to use lessons they write after failed attempts. JudgeMix asks an expert to step in when the agent needs help. Simulate to Generalize creates practice tasks from API specifications, and our MoE work studies which experts an agent uses at each step. I also study how agents reason across videos in MAGNET, which steps matter in long reasoning traces, and how multimodal agents combine perception and action.",
      "ids": [
        "judgemix",
        "moe-routing",
        "rltldr",
        "simulate",
        "minimal-cores",
        "agent-survey",
        "magnet"
      ]
    },
    {
      "id": "generation",
      "label": "Cross-modal Generation",
      "lines": [
        "Cross-modal",
        "generation"
      ],
      "period": "2023\u2013present",
      "color": "#b89846",
      "description": "How can we guide what a model changes and measure what it preserves? AffectEdit tests whether an image edit conveys a target emotion while keeping the original scene. MeLFusion (CVPR 2024, Highlight \u00b7 Top 2.8%) combines images and text to synthesize music. AdVerb (ICCV 2023) uses visual context to recover clean audio from reverberant recordings.",
      "ids": [
        "affectedit",
        "melfusion",
        "adverb"
      ]
    },
    {
      "id": "representation",
      "label": "Audio-Visual Representation Learning",
      "lines": [
        "Audio-visual",
        "representations"
      ],
      "period": "2021\u2013present",
      "color": "#8c76a6",
      "description": "This direction develops useful audio-visual representations while controlling the cost of perception. Listen to the Pixels (ICIP 2021) learns joint segmentation from correspondences between sound and vision. AudViSum (BMVC 2021) uses self-supervised reinforcement learning to produce diverse audio-visual summaries. EgoAdapt (ICCV 2025) brings this strand to efficient egocentric perception through adaptive cross-modal distillation and policy learning, covering action recognition, active-speaker localization, and behavior anticipation. This interest in selecting useful information also connects to my newer work on efficient reasoning.",
      "ids": [
        "egoadapt",
        "audvisum",
        "listen"
      ]
    },
    {
      "id": "understanding",
      "label": "Audio-Visual LLMs",
      "lines": [
        "Audio-visual",
        "LLMs"
      ],
      "period": "2024\u2013present",
      "color": "#c08b64",
      "description": "I build and evaluate models that jointly ground sound, video, and language. Meerkat (ECCV 2024) addresses fine-grained grounding in space and time. AURELIA (ICCV 2025) improves structured reasoning at test time, while AVTrustBench (ICCV 2025) examines robustness and reliability. AURA separates perceptual grounding from the validity of reasoning steps, revealing gaps that answer accuracy can miss. AMUSE (CVPR 2026) extends the direction to multi-speaker interactions: identifying who speaks, tracking roles and events, and evaluating agentic understanding, with RAFT for data-efficient alignment.",
      "ids": [
        "amuse",
        "aura",
        "aurelia",
        "avtrustbench",
        "meerkat"
      ]
    },
    {
      "id": "vision-language",
      "label": "Integrating Vision-Language",
      "lines": [
        "Integrating",
        "vision-language"
      ],
      "period": "2022\u2013present",
      "color": "#588f9b",
      "description": "Which parts of an image support the words a model generates? Concept Bottleneck Multimodal LLM connects the description of each object to its location through a shared concept token. My earlier work studies how models adapt to few examples in APoLLo, avoid spurious cues in ASPIRE, generate navigation instructions in Wayfinding, and infer perceived intent in social media posts in Intent-o-meter.",
      "ids": [
        "cbmllm",
        "intent",
        "aspire",
        "wayfinding",
        "apollo"
      ]
    },
    {
      "id": "photography",
      "label": "Computational Photography",
      "lines": [
        "Computational",
        "photography"
      ],
      "period": "2021\u20132023",
      "color": "#858e9a",
      "description": "Earlier work focuses on efficient image restoration and physically grounded evaluation. V-DESIRR (ICCV 2021) is a multi-scale network for single-image reflection removal, addressing weak through strong reflections. Measured Albedo in the Wild (MAW, ICCP 2023) introduces measured-albedo data and complementary metrics for evaluating intrinsic image decomposition. This strand sits alongside my broader work on inverse rendering and video quality assessment, including the video enhancement article linked under Miscellaneous.",
      "ids": [
        "maw",
        "vdesirr"
      ]
    }
  ]
};

/* Progressive enhancement: the publication and topic lists also work without JS. */
(function () {
  'use strict';
  const data = window.SC_RESEARCH;
  const byId = new Map(data.papers.map(paper => [paper.id, paper]));

  const controls = document.querySelector('[data-pub-controls]');
  if (controls) {
    const papers = Array.from(document.querySelectorAll('.sc-publications-list .sc-paper'));
    const groups = Array.from(document.querySelectorAll('[data-pub-year]'));
    const buttons = Array.from(controls.querySelectorAll('[data-year-filter]'));
    const search = document.getElementById('pub-search');
    const status = document.getElementById('pub-status');
    let selectedYear = 'all';
    const normalize = text => text.toLowerCase().replace(/rltl;dr/g, 'rltldr');
    const searchable = new Map(papers.map(paper => [paper, normalize(paper.textContent)]));

    function filterPapers() {
      const query = normalize(search.value.trim());
      let visible = 0;
      papers.forEach(paper => {
        const matchesYear = selectedYear === 'all' ||
          (selectedYear === 'earlier' ? Number(paper.dataset.year) < 2024 : paper.dataset.year === selectedYear);
        const matchesText = !query || searchable.get(paper).includes(query);
        paper.hidden = !(matchesYear && matchesText);
        if (!paper.hidden) visible += 1;
      });
      groups.forEach(group => {
        const count = Array.from(group.querySelectorAll('.sc-paper')).filter(paper => !paper.hidden).length;
        group.hidden = count === 0;
        group.querySelector('.sc-paper-year span').textContent = count + (count === 1 ? ' paper' : ' papers');
      });
      status.textContent = visible ? `${visible} of ${papers.length} papers` : 'No papers match. Try another year or search term.';
    }
    buttons.forEach(button => button.addEventListener('click', () => {
      selectedYear = button.dataset.yearFilter;
      buttons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
      filterPapers();
    }));
    search.addEventListener('input', filterPapers);
    controls.hidden = false;
    status.hidden = false;
    filterPapers();
  }

  document.querySelectorAll('.sc-figure-dialog').forEach(figureDialog => {
  if (figureDialog && typeof figureDialog.showModal === 'function') {
    figureDialog.closest('main').querySelectorAll('.sc-paper-image').forEach(anchor => anchor.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const source = anchor.querySelector('img');
      const enlarged = figureDialog.querySelector('img');
      enlarged.src = source.src;
      enlarged.alt = source.alt;
      enlarged.hidden = false;
      figureDialog.showModal();
      event.preventDefault();
    }));
  }
  });

  document.querySelectorAll('[data-garden-canvas]').forEach(canvas => {
  const main = canvas.closest('main');
  const dialog = main.querySelector('.sc-paper-dialog');
  const detail = name => dialog.querySelector('[data-paper-detail="' + name + '"]');

  function openPaper(paper) {
    if (!dialog || typeof dialog.showModal !== 'function') return false;
    detail('title').textContent = paper.title;
    detail('summary').textContent = paper.summary +
      (paper.previous_title ? ' Previously titled “' + paper.previous_title + '”.' : '');
    const figure = detail('image');
    if (figure) {
      const listedFigure = document.getElementById('paper-' + paper.id)?.querySelector('img') ||
        main.querySelector('[data-paper-id="' + paper.id + '"] img');
      figure.src = listedFigure ? listedFigure.src : '/' + paper.image;
      figure.alt = paper.alt || 'Overview figure from ' + paper.short;
      figure.hidden = !paper.image;
    }
    const authorElement = detail('authors');
    authorElement.replaceChildren();
    const parts = paper.authors.split('Sanjoy Chowdhury');
    authorElement.append(document.createTextNode(parts[0]));
    if (parts.length > 1) {
      const name = document.createElement('strong');
      name.textContent = 'Sanjoy Chowdhury';
      authorElement.append(name, document.createTextNode(parts.slice(1).join('Sanjoy Chowdhury')));
    }
    const meta = detail('meta');
    meta.replaceChildren();
    const venue = document.createElement('span');
    venue.className = 'sc-venue';
    venue.textContent = `${paper.venue} ${paper.venue_year ?? paper.year}`;
    const topic = document.createElement('span');
    const labels = [paper.venue === 'arXiv' && 'Preprint', paper.status, paper.topic_label];
    topic.textContent = '· ' + labels.filter(Boolean).join(' · ');
    meta.append(venue, topic);
    if (paper.recognition) {
      const recognition = document.createElement('span');
      recognition.className = 'sc-badge sc-award-badge';
      recognition.textContent = paper.recognition;
      meta.appendChild(recognition);
    }

    const presentations = detail('presentations');
    if (presentations) {
      presentations.replaceChildren();
      presentations.hidden = !paper.presentations?.length;
      if (paper.presentations?.length) {
        const label = document.createElement('strong');
        label.textContent = 'Presentations: ';
        presentations.append(label);
        paper.presentations.forEach((presentation, index) => {
          if (index) presentations.append(document.createTextNode(' · '));
          const link = document.createElement('a');
          link.href = presentation.url;
          link.textContent = presentation.label;
          if (/\b(oral|spotlight|highlight)\b/i.test(presentation.label)) link.className = 'sc-recognition-emphasis';
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          presentations.append(link);
        });
      }
    }
    const links = detail('links');
    links.replaceChildren();
    paper.links.forEach(resource => {
      const anchor = document.createElement('a');
      anchor.href = resource.url;
      anchor.textContent = resource.label;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      links.appendChild(anchor);
      const repo = resource.url.match(/^https:\/\/github\.com\/([^/]+\/[^/#?]+)/);
      if (repo && Number(resource.stars) >= 20) {
        const badge = document.createElement('a');
        badge.className = 'sc-stars';
        badge.href = 'https://github.com/' + repo[1];
        badge.target = '_blank';
        badge.rel = 'noopener noreferrer';
        const image = document.createElement('img');
        image.src = 'https://img.shields.io/github/stars/' + repo[1] + '?style=social&label=Stars';
        image.alt = 'GitHub stars for ' + repo[1];
        image.loading = 'lazy';
        image.height = 20;
        badge.append(image);
        links.appendChild(badge);
      }

    });
    dialog.showModal();
    return true;
  }
  if (dialog) dialog.addEventListener('click', event => {
    if (event.target === dialog) {
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
    }
  });

  canvas.querySelectorAll('.sc-flower[data-paper]').forEach(flower => {
    const paper = byId.get(flower.dataset.paper);
    if (!paper) return;
    flower.addEventListener('click', event => {
      if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && openPaper(paper)) event.preventDefault();
    });
    flower.addEventListener('keydown', event => {
      if (event.key === ' ') {
        event.preventDefault();
        if (!openPaper(paper)) window.location.href = paper.primary;
      }
    });
  });
  });
}());

/* Compatibility for the earlier standalone flower demo. */
if (window.jQuery && document.getElementById("flower_template")) {
// turn the flat representation into a tree

var flowerTemplateHTML = $('#flower_template').html();

var garden_height = 480;
// alert($('body').width());
// if($('body').width() < 768) {
//     garden_height *= 2;
//     alert('mobile');
// }
// const plantWidth = garden.width() / research_garden.length;
const plantWidth = 400;
var root_stem_height = 70;
var root_offset = 60;
var stem_height = 80;

const waveWidth = 150, wave_offset = 80, waveHeight = 50;
const cloudWidth = 75, cloudHeight = 30, cloud_offset = 0;
var research_garden = [];
var id2paper = {};

function build_garden(papers) {
    research_garden = [];
    id2paper = {};
    for(var paper of papers) {
        id2paper[paper.id] = paper;
        
        if(paper.root_node) {
            research_garden.push({plant_name: paper.root_name, flower_color: paper.root_color, papers: [paper]});
        }
        else {
            var parent = id2paper[paper.parent];
            if(!parent.children) {
                parent.children = [];
            }
            parent.children.push(paper);
        }
    }

    var garden_width = plantWidth*research_garden.length+100;
    $('#garden').width(garden_width).height(garden_height);
    $('#garden_container'); // .width(garden_width).height
    
    calculate_coauthors(papers);
    renderGarden();
}

var flower_positions = {};

function createPlant(plant, x_pos, plant_index) {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("transform", `translate(${x_pos}, ${garden_height})`);

    // Add plant name
    const nameLabel = document.createElementNS("http://www.w3.org/2000/svg", "text");
    nameLabel.setAttribute("class", "direction-label");
    nameLabel.setAttribute("x", "0");
    nameLabel.setAttribute("y", `-${root_offset-15}`);
    const lines = plant.plant_name.split('\n');
    lines.forEach((line, index) => {
        const tspan = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
        tspan.textContent = line;
        tspan.setAttribute("x", "0");
        tspan.setAttribute("y", `${(index-1)*1.0-0.8}em`);
        tspan.setAttribute("class", `plant_label${index}`);
        nameLabel.appendChild(tspan);
    });

    // let's add a straight root stem
    const rootStem = document.createElementNS("http://www.w3.org/2000/svg", "path");
    rootStem.setAttribute("class", "stem root_stem");
    rootStem.setAttribute("d", `M0,-${root_offset} L0,-${root_stem_height+root_offset}`);
    g.appendChild(rootStem);
    g.flower_color = plant.flower_color;
    g.appendChild(nameLabel);

    plant.papers.forEach((paperTree, index) => {
        drawPaperTree(g, paperTree, 0, -(root_stem_height+root_offset), x_pos, plant_index);
    });

    return g;
}
function get_whiter_color(color, factor) {
    // the color is in the format #RRGGBB
    var r = parseInt(color.slice(1, 3), 16);
    var g = parseInt(color.slice(3, 5), 16);
    var b = parseInt(color.slice(5, 7), 16);
    r = Math.min(255, r + factor);
    g = Math.min(255, g + factor);
    b = Math.min(255, b + factor);
    return `#${r.toString(16)}${g.toString(16)}${b.toString(16)}`;
}
function drawPaperTree(parentElement, paper, x_offset, y_offset, plant_x_pos, plant_index) {
    flower_positions[paper.id] = {x: x_offset+plant_x_pos, y: y_offset};

    paper.flower_color = parentElement.flower_color;            
    var flower_class = `plant_${plant_index}`;
    
    var whiter_color = get_whiter_color(paper.flower_color, -30);
    var additional_css = `.${flower_class} {fill: ${whiter_color};} .flower:hover .${flower_class} {fill: ${paper.flower_color};}`;

    $('#flower_css').append(additional_css);
    // Create flower
    const flower = document.createElementNS("http://www.w3.org/2000/svg", "g");
    flower.setAttribute("class", "flower");
    flower.setAttribute('id', 'flower_'+paper.id);
    var flowerHTML = flowerTemplateHTML.replaceAll(/\[\[FLOWER_CLASS\]\]/g, flower_class);
    flowerHTML = flowerHTML.replaceAll(/\[\[X\]\]/g, 0);
    flowerHTML = flowerHTML.replaceAll(/\[\[Y\]\]/g, 0);

    // flower.innerHTML = flowerHTML;
    // instead, put the flowerHTML into a subgroup
    flowerHTML = `<g class='flower_subgroup'>${flowerHTML}</g>`;
    flower.innerHTML = flowerHTML;
    flower.setAttribute("onclick", `open_paper('${paper.id}')`);
    flower.setAttribute("transform", `translate(${x_offset}, ${y_offset})`);
    // do it without using the 
    
    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("class", "label");
    label.setAttribute("onclick", `open_paper('${paper.id}')`);

    // add the venue to the title_lines
    var titleLines = paper.title.split('\n');
    if(paper.venue) {
        titleLines.push(paper.venue);
    }
    var title_x_offset = (paper.is_left_child)?x_offset-30:x_offset+30;

    titleLines.forEach((line, index) => {
        const tspan = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
        tspan.textContent = line;
        tspan.setAttribute("class", `paper_label${index} ${paper.is_left_child ? "left_child_title" : ""}`);
        tspan.setAttribute("x", title_x_offset);
        tspan.setAttribute("y", `${y_offset + 15 + (index)*20 - (0.5) * 20 * (titleLines.length)}`);
        label.appendChild(tspan);
    });

    if (paper.children) {
        if (paper.children.length == 1) {
            const child = paper.children[0];
            // this is just a straight line up
            const stem = document.createElementNS("http://www.w3.org/2000/svg", "path");
            stem.setAttribute("class", "stem");
            stem.setAttribute("d", `M${x_offset},${y_offset} L${x_offset},${y_offset-stem_height}`);
            parentElement.appendChild(stem);
            drawPaperTree(parentElement, child, x_offset, y_offset - stem_height, plant_x_pos, plant_index);
        }
        else if (paper.children.length == 2) {
            const leftChild = paper.children[0];
            leftChild.is_left_child = 1;
            const rightChild = paper.children[1];
            const leftStem = document.createElementNS("http://www.w3.org/2000/svg", "path");
            leftStem.setAttribute("class", "stem");
            leftStem.setAttribute("d", `M${x_offset},${y_offset} C${x_offset-30},${y_offset+5} ${x_offset-50},${y_offset} ${x_offset - 50},${y_offset-stem_height}`);
            parentElement.appendChild(leftStem);
            drawPaperTree(parentElement, leftChild, x_offset - 50, y_offset - stem_height, plant_x_pos, plant_index);
            const rightStem = document.createElementNS("http://www.w3.org/2000/svg", "path");
            rightStem.setAttribute("class", "stem");
            rightStem.setAttribute("d", `M${x_offset},${y_offset} C${x_offset+30},${y_offset+5} ${x_offset+50},${y_offset} ${x_offset + 50},${y_offset-stem_height}`);
            parentElement.appendChild(rightStem);
            drawPaperTree(parentElement, rightChild, x_offset + 50, y_offset - stem_height, plant_x_pos, plant_index);
        }
    }

    parentElement.appendChild(flower);

    if (paper.indirect_connections) {
        paper.indirect_connections.forEach((indirect_connection) => {
            const indirect_connection_pos = flower_positions[indirect_connection];
            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute("class", "indirect_connection");
            line.setAttribute("x1", x_offset+plant_x_pos);
            line.setAttribute("y1", y_offset+garden_height);
            line.setAttribute("x2", indirect_connection_pos.x);
            line.setAttribute("y2", indirect_connection_pos.y+garden_height);
            $(".indirect-connections-group").append(line);
        });
    }

    parentElement.appendChild(label);

    bringFlowersToFront();
}
function open_paper(paper_id) {
    // var paper = id2paper[paper_id];
    // window.open(paper.url, '_blank');
    // instead of that, we're going to open a centered modal with some info about the paper
    $('#paper_modal').fadeIn(200);
    $('#paper_modal_title').text(id2paper[paper_id].full_title);
    $('#paper_modal_venue').text("— " + id2paper[paper_id].venue);
    $('#paper_modal_content').text(id2paper[paper_id].summary);
    var links = `<a href='${id2paper[paper_id].url}' target='_blank'>arXiv</a>`;
    if(id2paper[paper_id].additional_links) {
        for(var link_type of Object.keys(id2paper[paper_id].additional_links)) {
            links += `<a href="${id2paper[paper_id].additional_links[link_type]}" target="_blank">${link_type}</a>`;
        }
    }
    $('#paper_modal_links').html(links);
}
function bringFlowersToFront() {
    var flowers = $(".flower");
    flowers.each(function() {
        // reappend it to its own parent
        $(this).appendTo($(this).parent());
    });
}

// Main rendering function
function renderGarden() {
    var garden_width = $('#garden').width();
    
    // Add a group for indirect connections at the start
    const indirectConnectionsGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    indirectConnectionsGroup.setAttribute("class", "indirect-connections-group");
    $('#garden').append(indirectConnectionsGroup);

    // now let's add clouds, same concept, but at the top instead of bottom
    var cloudSegments = Math.ceil(garden_width / cloudWidth);
    const wavyCloud = document.createElementNS("http://www.w3.org/2000/svg", "path");
    wavyCloud.setAttribute("class", "clouds");
    let cloudPath = `M0,0 C0,${cloud_offset+0.3*cloudHeight} 0,${cloud_offset+0.7*cloudHeight} 0,${cloud_offset}`;
    for (let i = 0; i < cloudSegments; i++) {
        const x1 = i * cloudWidth;
        const x2 = (i + 1) * cloudWidth;
        const cp1x = x1 + (cloudWidth * 0.25);
        const cp2x = x1 + (cloudWidth * 0.75);

        cloudPath += `C${cp1x},${cloud_offset + 0.3 * cloudHeight} ${cp2x},${cloud_offset + 0.7 * cloudHeight} ${x2},${cloud_offset}`;
    }
    cloudPath += ` L${garden_width},0 L0,0 Z`; // Close the path by extending to top corners
    wavyCloud.setAttribute("d", cloudPath);
    $('#garden').append(wavyCloud);

    // Add wavy grass decoration at the top
    const wavyGrass = document.createElementNS("http://www.w3.org/2000/svg", "path");
    wavyGrass.setAttribute("class", "grass");
    
    // Create a wavy path using cubic bezier curves
    let wavePath = `M0,${garden_height - wave_offset} `;
    var waveSegments = Math.ceil(garden_width / waveWidth);
    for (let i = 0; i < waveSegments; i++) {
        const x1 = i * waveWidth;
        const x2 = (i + 1) * waveWidth;
        const cp1x = x1 + (waveWidth * 0.25);
        const cp2x = x1 + (waveWidth * 0.75);
        
        wavePath += `C${cp1x},${garden_height - wave_offset - 0.3 * waveHeight} ${cp2x},${garden_height - wave_offset - 0.7 * waveHeight} ${x2},${garden_height - wave_offset}`;
    }

    wavePath += ` L${garden_width},${garden_height} L0,${garden_height} Z`; // Close the path by extending to top corners
    wavyGrass.setAttribute("d", wavePath);
    $('#garden').append(wavyGrass);

    research_garden.forEach((plant, index) => {
        const x_pos = (index + 0.5) * plantWidth;
        const plantElement = createPlant(plant, x_pos, index);
        $('#garden').append(plantElement);
    });
}
function calculate_coauthors(papers) {
    // count top 10 coauthors
    var coauthor_counts = {};
    for(var i = papers.length-1; i >= 0; i--) {
        var paper = papers[i];
        for(var coauthor of paper.coauthors) {
            coauthor_counts[coauthor] = (coauthor_counts[coauthor] || 0) + 1;
        }
    }
    // sort by count
    var sorted_coauthors = Object.entries(coauthor_counts).sort((a, b) => b[1] - a[1]);
    for(var i = 0; i < 10; i++) {
        var coauthor = sorted_coauthors[i];
        var coauthor_escaped = coauthor[0].replaceAll("'", "\\'");
        $('#coauthor_list').append(`<div class="coauthor" onclick="select_coauthor('${coauthor_escaped}')">${coauthor[0]}</div>`);
    }
    // if there are no coauthors, hide the coauthor hall of fame
    if(sorted_coauthors.length == 0) {
        $('#coauthor_hall_of_fame').hide();
    }
}
var selected_coauthor = null;
function select_coauthor(coauthor) {
    if(selected_coauthor == coauthor) {
        selected_coauthor = null;
    }
    else {
        selected_coauthor = coauthor;
    }
    // iterate over papers, and add a class `.selected_flower` to the flowers that have the coauthor
    $('.flower').removeClass('selected_flower');
    for(var paper of papers) {
        if(paper.coauthors.includes(selected_coauthor)) {
            $(`#flower_${paper.id}`).addClass('selected_flower');
        }
    }
    $('.coauthor').removeClass('selected_coauthor');
    $(`.coauthor:contains('${selected_coauthor}')`).addClass('selected_coauthor');
}

window.build_garden = build_garden;
window.open_paper = open_paper;
window.select_coauthor = select_coauthor;
}

/* Theme preference persists across pages; use the device preference initially. */
(function () {
  const buttons = document.querySelectorAll('[data-theme-toggle]');
  function applyTheme(theme, persist) {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#101923' : '#ffffff';
    buttons.forEach(button => {
      button.setAttribute('aria-pressed', String(theme === 'dark'));
      button.setAttribute('aria-label', 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode');
      button.querySelector('[data-theme-label]').textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
    });
    if (persist) { try { localStorage.setItem('sc-theme', theme); } catch (_) {} }
  }
  applyTheme(document.documentElement.dataset.theme || 'light', false);
  buttons.forEach(button => button.addEventListener('click', () => applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true)));
  if (window.matchMedia) {
    const preference = window.matchMedia('(prefers-color-scheme: dark)');
    preference.addEventListener?.('change', event => {
      let saved; try { saved = localStorage.getItem('sc-theme'); } catch (_) {}
      if (saved !== 'light' && saved !== 'dark') applyTheme(event.matches ? 'dark' : 'light', false);
    });
  }
}());

/* Newly inserted news rows automatically receive the same featured treatment. */
(function(){const items=Array.from(document.querySelectorAll('#updates > .sc-news-list > .sc-news-item'));items.forEach((item,index)=>{item.classList.toggle('sc-news-featured',index<3);const time=item.querySelector('time');const old=item.querySelector('.sc-news-label');if(index<3 && time && !old){const label=document.createElement('span');label.className='sc-news-label';label.textContent='Latest';time.append(label);}else if(index>=3 && old){old.remove();}});})();
