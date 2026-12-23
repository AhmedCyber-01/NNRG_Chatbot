// Everything the chatbot can answer without calling the AI model.
export const knowledgeBase: Record<string, Record<string, string>> = {
  general: {
    contact:
      "📞 You can contact NNRG at:\n\nPhone: +91-8414-252644, 252645, 252646\nEmail: info@nnrg.edu.in\nAddress: Chowdariguda, Ghatkesar, Hyderabad",
    location: "📍 NNRG is located in Chowdariguda, Ghatkesar, Hyderabad, Telangana, India.",
  },
  about: {
    nnrg: "NNRG (Nalla Narasimha Reddy Education Society's Group of Institutions) is a premier educational institution established in 2009. We offer various undergraduate and postgraduate programs in engineering, management, and computer applications. Our campus is equipped with state-of-the-art facilities to provide quality education.",
    dean: "👨‍🏫 Dr. Janardhan Reddy is the Dean of NNRG. He oversees academic affairs and curriculum development. You can reach him at dean@nnrg.edu.in for academic-related inquiries.",
    director:
      "Dr. C.V. Krishna Reddy is the current Director of NNRG. He has extensive experience in educational administration and is committed to maintaining high academic standards. For more information, please visit https://nnrg.edu.in/about-us.php",
    principal:
      "Dr. G. Janardhana Raju is the Principal of NNRG. He oversees the academic and administrative functions of the college and is dedicated to providing quality education to students.",
    chairman:
      "Mr. Nalla Narasimha Reddy is the Chairman of NNRG. Under his visionary leadership, NNRG has grown into one of the premier educational institutions in the region. For more information about our chairman and management team, please visit https://nnrg.edu.in/about-us.php",
    vision:
      "To emerge as a premier technical institution striving for excellence in education, research and technological services contributing to the advancement of society.",
    mission:
      "Our mission is to:\n\n- Provide quality education through innovative teaching-learning processes\n- Foster research and development through industry collaboration\n- Develop entrepreneurial skills among students\n- Promote ethical values and leadership qualities",
    departments:
      "NNRG has 7 academic departments:\n\n1. Computer Science Engineering (CSE)\n2. Electronics & Communication Engineering (ECE)\n3. Electrical & Electronics Engineering (EEE)\n4. Mechanical Engineering (MECH)\n5. Civil Engineering (CIVIL)\n6. School of Management Sciences(MBA)\n7. School of Pharmacy",
  },
  academics: {
    "ug programs":
      "🎓 NNRG offers various undergraduate programs including:\n\n- B.Tech in Computer Science Engineering\n- B.Tech in Electronics & Communication\n- B.Tech in Mechanical Engineering\n- B.Tech in Civil Engineering\n- B.Tech in AI & ML\n- B.Tech in Data Science",
    "pg programs":
      "🎓 Our postgraduate programs include:\n\n- M.Tech in CSE\n- M.Tech in ECE\n- M.Tech in AI & ML\n- MBA\n- Pharma",
    "fee structure":
      "💰 The fee structure for 2024-25:\n\nB.Tech Programs:\n- CSE: ₹1,20,000/year\n- ECE: ₹1,15,000/year\n- Mechanical: ₹1,10,000/year\n\nPG Programs:\n- M.Tech: ₹85,000/year\n- MBA: ₹80,000/year",
  },
  facilities: {
    campus:
      "🏫 NNRG campus features:\n\n- Modern laboratories\n- Digital library\n- Sports complex\n- Wi-Fi enabled campus\n- Cafeteria\n- Transport facilities\n- Hostel accommodation\n- Medical facilities",
    transport:
      "🚌 College buses operate from various points in Hyderabad. Check route details at https://nnrg.edu.in/",
    placements:
      "💼 Our placement cell ensures excellent career opportunities. Recent recruiters include major IT companies and core engineering firms. Visit https://nnrg.edu.in/placement-cell.php for details.",
    sports:
      "🏆 NNRG offers excellent sports facilities including:\n\n- Indoor sports arena\n- Cricket ground\n- Basketball court\n- Volleyball court\n- Table tennis\n- Badminton courts\n- Gym with modern equipment\n\nWe regularly organize inter-college tournaments and encourage students to participate in state and national level competitions.",
    cafeteria:
      "🍽️ Our cafeteria provides:\n\n- Freshly prepared meals\n- Variety of snacks and beverages\n- Hygienic food preparation\n- Comfortable seating area\n- Special menu on festivals\n- Affordable prices\n\nThe cafeteria is open from 8:00 AM to 4:00 PM on all working days.",
    library:
      "📚 NNRG Library features:\n\n- Over 50,000 books\n- Digital resources and e-journals\n- Spacious reading halls\n- Online catalog system\n- Subscription to IEEE, Springer, and other journals\n- Extended hours during exams\n- Photocopying facilities\n\nLibrary hours: 9:00 AM to 4:00 PM (Monday-Saturday)",
    labs: "🔬 Our laboratories are equipped with state-of-the-art equipment and software:\n\n- Computer Labs with latest hardware and software\n- Electronics Labs with advanced testing equipment\n- Mechanical Workshops with modern machinery\n- Civil Engineering Labs with testing facilities\n- Chemistry and Physics Labs\n\nAll labs are maintained by experienced staff and updated regularly to keep pace with industry standards.",
    "anti-ragging":
      "🛡️ NNRG has a strict Anti-Ragging Policy in accordance with UGC regulations. Our Anti-Ragging Committee ensures a ragging-free campus environment. Any form of ragging is strictly prohibited and punishable. Students can report incidents to the committee members or through our dedicated helpline: +91-8414-252644 (ext. 123). We conduct regular awareness programs and have installed CCTV cameras across the campus for monitoring.",
    "medical facilities":
      "🏥 NNRG provides comprehensive medical facilities for students and staff:\n\n- On-campus medical center with qualified doctors\n- First-aid facilities in all buildings\n- Ambulance service for emergencies\n- Regular health check-up camps\n- Tie-ups with nearby hospitals for specialized care\n- Mental health counseling services\n\nThe medical center is open from 9:00 AM to 5:00 PM on all working days.",
    "hostel accommodation":
      "🏠 NNRG offers separate hostel facilities for boys and girls:\n\n- Well-furnished rooms (single, double, and triple sharing options)\n- 24/7 security with biometric access\n- Wi-Fi connectivity\n- Clean drinking water and hygienic food\n- Recreation rooms with TV and indoor games\n- Laundry services\n- Regular housekeeping\n\nFor hostel admission and fee details, contact the hostel warden at hostel@nnrg.edu.in.",
    "wi-fi campus":
      "📶 NNRG campus is fully Wi-Fi enabled with high-speed internet connectivity. Students and faculty can access the internet for academic and research purposes. The network is secured with proper authentication mechanisms and is monitored to ensure appropriate usage.",
  },
  events: {
    upcoming: "🎉 Stay tuned for upcoming events! Check our website for the latest updates.",
  },
  admissions: {
    procedure:
      "📝 The admission procedure for B.Tech programs is based on state-level entrance exams. For more details, visit https://nnrg.edu.in/admission-process.php",
    eligibility:
      "To be eligible for B.Tech programs, students must have completed 10+2 with Mathematics, Physics, and Chemistry. For more specific eligibility criteria, please visit our website.",
  },
  college: {
    "is nnrg good":
      "NNRG is recognized as one of the top engineering colleges in Hyderabad. We have excellent faculty, state-of-the-art infrastructure, and strong industry connections. Our placement record is impressive with students being placed in leading companies. We also focus on holistic development through various extracurricular activities.",
    "about nnrg":
      "NNRG is a premier educational institution established in 2009, offering various undergraduate and postgraduate programs in engineering, management, and computer applications. We are approved by AICTE and affiliated to JNTUH. Our campus spans over 25 acres with modern facilities including well-equipped laboratories, digital library, sports complex, and more.",
    "how is nnrg":
      "NNRG is known for its quality education, experienced faculty, and excellent infrastructure. We have a strong focus on both academic excellence and practical learning. Our placement record is impressive, with students being placed in leading companies across various sectors. We also encourage research and innovation through various initiatives.",
    "where is nnrg":
      "NNRG is located in Chowdariguda, Ghatkesar, Hyderabad, Telangana, India. The campus is approximately 25 km from the city center and is well-connected by public transport.",
    "nnrg ranking":
      "NNRG is consistently ranked among the top engineering colleges in Telangana. We have received various accolades for our academic excellence, infrastructure, and placement records. Our commitment to quality education has earned us recognition from various educational bodies.",
  },
  departments: {
    cse: "The Department of Computer Science Engineering (CSE) at NNRG is headed by Dr. K. Rameshwaraiah. The department offers B.Tech in CSE, AI & ML, and Data Science. The department has state-of-the-art labs and experienced faculty members who are dedicated to providing quality education to students.",
    ece: "The Department of Electronics & Communication Engineering (ECE) at NNRG is headed by Dr. S. Ravi Chand. The department offers B.Tech and M.Tech programs in ECE. The department has well-equipped laboratories for practical training and research.",
    eee: "The Department of Electrical & Electronics Engineering (EEE) at NNRG is headed by DR. P. Ramesh. The department offers B.Tech in EEE with a focus on power systems, control systems, and electrical machines.",
    mech: "The Department of Mechanical Engineering at NNRG is headed by DR. G. Janardhana Raju. The department offers B.Tech in Mechanical Engineering with specializations in thermal engineering, design engineering, and manufacturing engineering.",
    civil:
      "The Department of Civil Engineering at NNRG is headed by Y Srinivas. The department offers B.Tech in Civil Engineering with a focus on structural engineering, transportation engineering, and environmental engineering.",
    mba: "The Department of Master of Business Administration at NNRG is headed by Dr.T.Ravindra Reddy. The department offers MBA program with specializations in finance, marketing, human resources, and operations management.",
    pharma:
      "The Department of Pharmacy at NNRG is headed by Prof. Krishna Mohan Chinnala. The department offers high quality education and training in interdisciplinary aspects of Pharmaceutical Sciences.",
  },
  hod: {
    cse: "Dr. K. Rameshwaraiah is the Head of Department (HOD) for Computer Science Engineering at NNRG. He has over 15 years of experience in teaching and research in the field of computer science.",
    ece: "Dr. S. Ravi Chand is the Head of Department (HOD) for Electronics & Communication Engineering at NNRG. He has extensive experience in the field of communication systems and signal processing.",
    eee: "DR. P. Ramesh is the Head of Department (HOD) for Electrical & Electronics Engineering at NNRG. He specializes in power systems and electrical machines.",
    mech: "DR. G. Janardhana Raju is the Head of Department (HOD) for Mechanical Engineering at NNRG. He has expertise in thermal engineering and fluid mechanics.",
    civil:
      "Y Srinivas is the Head of Department (HOD) for Civil Engineering at NNRG. He specializes in structural engineering and construction management.",
    mba: "Dr.T.Ravindra Reddy is the Head of Department (HOD) for Master of Business Administration at NNRG. He has expertise in finance and strategic management.",
    pharma:
      "Prof. Krishna Mohan Chinnala is the Head of the Department(HOD) for Pharmacy at NNRG. He has expertise in Pharmacology and Toxicology.",
  },
}

// Course syllabi, keyed by subject
export const syllabi: Record<string, string> = {
  "course structure": "The B.Tech in Computer Science and Engineering program consists of 8 semesters spread across 4 years. The curriculum includes core subjects, professional electives, open electives, and mandatory courses. Each semester has a mix of theory and practical courses with associated credits.",
  "first year": "First year B.Tech CSE includes subjects like Mathematics-I, Chemistry, Basic Electrical Engineering, Engineering Workshop, English, Programming for Problem Solving, Applied Physics, and Engineering Graphics, along with respective labs.",
  "first year first semester": "First year first semester includes: Mathematics-I, Chemistry, Basic Electrical Engineering, Engineering Workshop, English, Engineering Chemistry Lab, English Language and Communication Skills Lab, and Basic Electrical Engineering Lab.",
  "first year second semester": "First year second semester includes: Mathematics-II, Applied Physics, Programming for Problem Solving, Engineering Graphics, Applied Physics Lab, Programming for Problem Solving Lab, and Environmental Science (mandatory course).",
  "second year": "Second year B.Tech CSE includes subjects like Analog and Digital Electronics, Data Structures, Computer Oriented Statistical Methods, Computer Organization and Architecture, Object Oriented Programming using C++, Discrete Mathematics, Business Economics & Financial Analysis, Operating Systems, Database Management Systems, and Java Programming, along with respective labs.",
  "second year first semester": "Second year first semester includes: Analog and Digital Electronics, Data Structures, Computer Oriented Statistical Methods, Computer Organization and Architecture, Object Oriented Programming using C++, Analog and Digital Electronics Lab, Data Structures Lab, IT Workshop Lab, C++ Programming Lab, and Gender Sensitization Lab.",
  "second year second semester": "Second year second semester includes: Discrete Mathematics, Business Economics & Financial Analysis, Operating Systems, Database Management Systems, Java Programming, Operating Systems Lab, Database Management Systems Lab, Java Programming Lab, and Constitution of India (mandatory course).",
  "third year": "Third year B.Tech CSE includes subjects like Formal Languages & Automata Theory, Software Engineering, Computer Networks, Web Technologies, Professional Electives, Machine Learning, Compiler Design, Design and Analysis of Algorithms, along with respective labs.",
  "third year first semester": "Third year first semester includes: Formal Languages & Automata Theory, Software Engineering, Computer Networks, Web Technologies, Professional Elective-I, Professional Elective-II, Software Engineering Lab, Computer Networks & Web Technologies Lab, Advanced Communication Skills Lab, and mandatory courses on Intellectual Property Rights and Fundamentals of AI.",
  "third year second semester": "Third year second semester includes: Machine Learning, Compiler Design, Design and Analysis of Algorithms, Professional Elective-III, Open Elective-I, Machine Learning Lab, Compiler Design Lab, Professional Elective-III Lab, and mandatory courses on Environmental Science and Cyber Security.",
  "fourth year": "Fourth year B.Tech CSE includes subjects like Cryptography & Network Security, Data Mining, Professional Electives, Open Electives, Organizational Behaviour, along with project work and internship.",
  "fourth year first semester": "Fourth year first semester includes: Cryptography & Network Security, Data Mining, Professional Elective-IV, Professional Elective-V, Open Elective-II, Cryptography & Network Security Lab, Industrial Oriented Mini Project/Summer Internship, Seminar, and Project Stage-I.",
  "fourth year second semester": "Fourth year second semester includes: Organizational Behaviour, Professional Elective-VI, Open Elective-III, and Project Stage-II.",
  "professional electives": "Professional Electives in B.Tech CSE include: Information Theory & Coding, Advanced Computer Architecture, Data Analytics, Image Processing, Principles of Programming Languages, Computer Graphics, Advanced Operating Systems, Information Retrieval Systems, Distributed Databases, Natural Language Processing, Concurrent Programming, Network Programming, Scripting Languages, Mobile Application Development, Software Testing Methodologies, Graph Theory, Introduction to Embedded Systems, Artificial Intelligence, Cloud Computing, Ad-hoc & Sensor Networks, Advanced Algorithms, Real Time Systems, Soft Computing, Internet of Things, Software Process & Project Management, Computational Complexity, Distributed Systems, Neural Networks & Deep Learning, Human Computer Interaction, and Cyber Forensics.",
  "software engineering": "Software Engineering (21CS502PC) covers: Introduction to Software Engineering, A Generic view of process, Process models, Software Requirements, Requirements engineering process, System models, Design Engineering, Creating an architectural design, Testing Strategies, Product metrics, Metrics for Process and Products, Risk management, and Quality Management.",
  "computer networks": `Computer Networks Syllabus (CSE-503PC):

Unit 1: Network Fundamentals
- Network Types and Topologies
- OSI and TCP/IP Models
- Network Devices
- Transmission Media

Unit 2: Data Link Layer
- Error Detection and Correction
- Flow Control
- Multiple Access Protocols
- Ethernet and IEEE 802.11

Unit 3: Network Layer
- IP Addressing and Subnetting
- Routing Algorithms
- IPv4 and IPv6
- ICMP and ARP

Unit 4: Transport Layer
- TCP and UDP
- Flow Control and Congestion Control
- Connection Management
- Socket Programming

Unit 5: Application Layer
- DNS, HTTP, FTP
- Email Protocols
- Network Security
- Quality of Service`,
  "web technologies": `Web Technologies Syllabus (CSE-504PC):

Unit 1: HTML and CSS
- HTML5 Elements and Attributes
- CSS3 Selectors and Properties
- Responsive Web Design
- Bootstrap Framework

Unit 2: JavaScript
- JavaScript Fundamentals
- DOM Manipulation
- Event Handling
- AJAX and JSON

Unit 3: PHP
- PHP Syntax and Variables
- Control Structures
- Form Handling
- Database Connectivity

Unit 4: XML and Servlets
- XML Structure and Validation
- DTD and XML Schema
- Servlet Lifecycle
- Request and Response Handling

Unit 5: JSP and Frameworks
- JSP Scripting Elements
- Custom Tags
- MVC Architecture
- Introduction to Angular/React`,
  "machine learning": `Machine Learning Syllabus (CSE-601PC):

Unit 1: Introduction to ML
- Types of Machine Learning
- Supervised vs Unsupervised Learning
- Model Evaluation Metrics
- Bias-Variance Tradeoff

Unit 2: Regression and Classification
- Linear and Logistic Regression
- Decision Trees
- Naive Bayes Classifier
- Support Vector Machines

Unit 3: Neural Networks
- Perceptrons
- Multilayer Networks
- Backpropagation
- Deep Learning Fundamentals

Unit 4: Unsupervised Learning
- Clustering Algorithms
- K-means and Hierarchical Clustering
- Dimensionality Reduction
- Principal Component Analysis

Unit 5: Advanced Topics
- Reinforcement Learning
- Ensemble Methods
- Genetic Algorithms
- Practical Applications`,
  "compiler design": `Compiler Design Syllabus (CSE-602PC):

Unit 1: Introduction to Compilers
- Compiler Structure
- Lexical Analysis
- Regular Expressions
- Finite Automata

Unit 2: Syntax Analysis
- Context-Free Grammars
- Top-Down Parsing
- Bottom-Up Parsing
- LR Parsers

Unit 3: Semantic Analysis
- Syntax-Directed Definitions
- Type Checking
- Symbol Tables
- Intermediate Code Generation

Unit 4: Runtime Environments
- Storage Organization
- Parameter Passing
- Symbol Table Management
- Memory Allocation

Unit 5: Code Optimization
- Basic Blocks and Flow Graphs
- Code Optimization Techniques
- Loop Optimization
- Code Generation`,
  "design and analysis of algorithms": `Design and Analysis of Algorithms Syllabus (CSE-603PC):

Unit 1: Algorithm Analysis
- Asymptotic Notation
- Recurrence Relations
- Master Theorem
- Amortized Analysis

Unit 2: Divide and Conquer
- Binary Search
- Merge Sort and Quick Sort
- Strassen's Matrix Multiplication
- Closest Pair of Points

Unit 3: Dynamic Programming
- Optimal Substructure
- Memoization
- Longest Common Subsequence
- Knapsack Problem

Unit 4: Greedy Algorithms
- Activity Selection
- Huffman Coding
- Minimum Spanning Trees
- Dijkstra's Algorithm

Unit 5: Advanced Topics
- NP-Completeness
- Approximation Algorithms
- Randomized Algorithms
- String Matching Algorithms`,
  "cryptography and network security": `Cryptography and Network Security Syllabus (CSE-701PC):

Unit 1: Introduction to Security
- Security Concepts and Principles
- Attacks and Services
- Security Mechanisms
- Cryptographic Algorithms

Unit 2: Symmetric Key Cryptography
- DES, AES, and Blowfish
- Block Cipher Modes
- Stream Ciphers
- Key Distribution

Unit 3: Asymmetric Key Cryptography
- RSA Algorithm
- Diffie-Hellman Key Exchange
- Digital Signatures
- Public Key Infrastructure

Unit 4: Network Security
- Authentication Protocols
- Email Security
- IP Security
- Web Security

Unit 5: System Security
- Firewalls and IDS
- Malware and Countermeasures
- Security Policies
- Ethical Hacking`,
  "data mining": `Data Mining Syllabus (CSE-702PC):

Unit 1: Introduction to Data Mining
- Data Mining Process
- Data Preprocessing
- Data Warehousing
- OLAP Operations

Unit 2: Association Rule Mining
- Frequent Itemset Generation
- Apriori Algorithm
- FP-Growth Algorithm
- Association Rule Generation

Unit 3: Classification
- Decision Trees
- Bayesian Classification
- Rule-Based Classification
- Model Evaluation

Unit 4: Clustering
- Partitioning Methods
- Hierarchical Methods
- Density-Based Methods
- Grid-Based Methods

Unit 5: Advanced Topics
- Outlier Analysis
- Time Series Analysis
- Web Mining
- Text Mining`,
  "organizational behaviour": "Organizational Behaviour (21SM801MS) covers: Introduction to OB, Cognitive Processes, Dynamics of OB, Power and Politics, and Leading High performance.",
  "operating systems": `Operating Systems Syllabus (CSE-403PC):

Unit 1: Introduction
- OS Functions and Characteristics
- OS Structure and Operations
- System Calls
- System Programs

Unit 2: Process Management
- Process Concepts and Scheduling
- Operations on Processes
- Interprocess Communication
- CPU Scheduling Algorithms
- Process Synchronization

Unit 3: Memory Management
- Memory Allocation Strategies
- Virtual Memory
- Page Replacement Algorithms
- Segmentation

Unit 4: File Systems
- File Concepts and Access Methods
- Directory Structure
- File System Implementation
- Disk Structure and Management

Unit 5: I/O Systems & Protection
- I/O Hardware and Software
- Disk Scheduling
- Protection Mechanisms
- Security Problems and Solutions`,
  "data structures": `Data Structures Syllabus (CSE-302PC):

Unit 1: Introduction to Data Structures
- Abstract Data Types
- Time and Space Analysis
- Asymptotic Notation
- Performance Analysis

Unit 2: Linear Data Structures
- Arrays and their Applications
- Linked Lists (Singly, Doubly, Circular)
- Stacks and Applications
- Queues and Applications

Unit 3: Trees
- Binary Trees
- Binary Search Trees
- Tree Traversals
- AVL Trees
- B-Trees and B+ Trees

Unit 4: Graphs
- Graph Representations
- Graph Traversals (BFS, DFS)
- Shortest Path Algorithms
- Minimum Spanning Trees

Unit 5: Searching and Sorting
- Linear and Binary Search
- Hashing Techniques
- Sorting Algorithms
- External Sorting`,
  "artificial intelligence": `Artificial Intelligence Syllabus (CSE-PE-I):

Unit 1: Introduction to AI
- Intelligent Agents
- Problem Solving
- Search Strategies
- Heuristic Functions

Unit 2: Knowledge Representation
- Propositional Logic
- First-Order Logic
- Semantic Networks
- Frames and Scripts

Unit 3: Reasoning
- Forward and Backward Chaining
- Resolution
- Nonmonotonic Reasoning
- Probabilistic Reasoning

Unit 4: Machine Learning in AI
- Supervised Learning
- Unsupervised Learning
- Reinforcement Learning
- Neural Networks

Unit 5: Applications
- Natural Language Processing
- Computer Vision
- Robotics
- Expert Systems`,
  "cloud computing": `Cloud Computing Syllabus:

Unit 1: Introduction to Cloud
- Cloud Computing Concepts and Principles
- Service Models (IaaS, PaaS, SaaS)
- Deployment Models (Public, Private, Hybrid, Community)
- Cloud Architecture and Infrastructure
- Virtualization Technologies

Unit 2: Cloud Platforms and Services
- Amazon Web Services (AWS)
- Microsoft Azure
- Google Cloud Platform
- IBM Cloud
- Cloud Service Management

Unit 3: Cloud Security and Governance
- Security Challenges in Cloud
- Identity and Access Management
- Data Protection in Cloud
- Compliance and Governance
- Risk Management

Unit 4: Cloud Application Design
- Cloud-Native Applications
- Microservices Architecture
- Containers and Kubernetes
- Serverless Computing
- DevOps in Cloud

Unit 5: Advanced Topics
- Multi-Cloud Strategies
- Edge Computing
- Cloud Performance Optimization
- Big Data in Cloud
- Case Studies and Industry Applications`,
  "dbms": `Database Management Systems Syllabus (CSE-305PC):

Unit 1: Introduction to DBMS
- Database System Concepts
- Data Models
- Database Languages
- Database Architecture

Unit 2: Relational Model
- Relational Algebra
- SQL Fundamentals
- Integrity Constraints
- Views and Indexes

Unit 3: Database Design
- Entity-Relationship Model
- Normalization
- Functional Dependencies
- Schema Refinement

Unit 4: Transaction Management
- ACID Properties
- Concurrency Control
- Recovery Techniques
- Serializability

Unit 5: Advanced Topics
- Distributed Databases
- Object-Oriented Databases
- Data Warehousing
- Big Data and NoSQL`,
  "m1": `Mathematics-I Syllabus (21MA101BS):

Unit 1: Matrices
- Rank of a matrix
- Elementary transformations
- Eigenvalues and eigenvectors
- Cayley-Hamilton theorem
- Diagonalization

Unit 2: Differential Calculus
- Taylor's and Maclaurin's series
- Maxima and minima of functions of two variables
- Lagrange method of multipliers
- Jacobians

Unit 3: Mean Value Theorems
- Rolle's theorem
- Lagrange's mean value theorem
- Cauchy's mean value theorem
- Taylor's and Maclaurin's theorems

Unit 4: Multivariable Calculus
- Double integrals
- Change of order of integration
- Triple integrals
- Change of variables

Unit 5: Vector Calculus
- Vector differentiation
- Gradient, divergence, and curl
- Vector integration
- Line, surface, and volume integrals
- Theorems of Green, Gauss, and Stokes`,
  "m2": `Mathematics-II Syllabus (21MA201BS):

Unit 1: First Order Differential Equations
- Exact, linear and Bernoulli equations
- Applications of first order differential equations
- Orthogonal trajectories

Unit 2: Higher Order Linear Differential Equations
- Homogeneous and non-homogeneous linear differential equations
- Method of variation of parameters
- Cauchy's and Legendre's linear equations

Unit 3: Laplace Transforms
- Laplace transforms of standard functions
- Inverse Laplace transforms
- Transforms of derivatives and integrals
- Convolution theorem

Unit 4: Fourier Series
- Fourier series of periodic functions
- Even and odd functions
- Half-range Fourier series
- Parseval's identity

Unit 5: Partial Differential Equations
- Formation of partial differential equations
- Solutions of first order linear and non-linear PDEs
- Method of separation of variables
- Applications to wave, heat and Laplace equations`,
  "chemistry": `Chemistry Syllabus (21CH102BS):

Unit 1: Atomic and Molecular Structure
- Schrodinger wave equation
- Molecular orbital theory
- Hybrid orbitals
- Applications of VSEPR theory

Unit 2: Spectroscopic Techniques and Applications
- Principles of spectroscopy
- IR, UV-Vis, NMR, and Mass spectroscopy
- Applications in structure determination

Unit 3: Intermolecular Forces and Potential Energy Surfaces
- Van der Waals forces
- Hydrogen bonding
- Potential energy surfaces
- Dipole moment and polarizability

Unit 4: Water and its Treatment
- Hardness of water
- Water treatment methods
- Desalination
- Purification techniques

Unit 5: Stereochemistry and Organic Reactions
- Representation of 3D structures
- Conformational analysis
- Reaction mechanisms
- Synthetic applications`,
  "formal languages": `Formal Languages and Automata Theory Syllabus (21CS501PC):

Unit 1: Introduction to Finite Automata
- Deterministic Finite Automata (DFA)
- Non-deterministic Finite Automata (NFA)
- Equivalence of DFA and NFA
- Finite Automata with Epsilon-transitions

Unit 2: Regular Languages
- Regular expressions
- Regular grammars
- Properties of regular languages
- Pumping lemma for regular languages

Unit 3: Context-Free Languages
- Context-free grammars
- Derivation trees
- Ambiguity in grammars
- Pushdown automata

Unit 4: Properties of Context-Free Languages
- Normal forms (Chomsky and Greibach)
- Pumping lemma for context-free languages
- Closure properties
- Decision algorithms

Unit 5: Turing Machines and Undecidability
- Turing machine model
- Variants of Turing machines
- Undecidable problems
- Halting problem
- Post correspondence problem`,
}

// Lab details, keyed by lab
export const labs: Record<string, string> = {
  "operating systems lab": `Operating Systems Lab Syllabus:

1. Simulation of CPU scheduling algorithms:
   - First-Come-First-Served
   - Shortest Job First
   - Priority Scheduling
   - Round Robin

2. Implementation of process synchronization problems:
   - Producer-Consumer problem
   - Reader-Writer problem
   - Dining Philosophers problem

3. Implementation of memory management algorithms:
   - First-Fit, Best-Fit, Worst-Fit
   - Paging techniques
   - Page replacement algorithms (FIFO, LRU, Optimal)

4. Implementation of file allocation strategies:
   - Sequential
   - Indexed
   - Linked

5. Implementation of disk scheduling algorithms:
   - FCFS, SSTF, SCAN, C-SCAN

6. Shell programming exercises:
   - Basic shell commands
   - Shell scripts with decision making
   - Shell scripts with looping statements`,
  "dbms lab": `DBMS Lab Syllabus:

1. Database Creation and Manipulation:
   - Creating database schemas
   - Defining tables with constraints
   - Inserting, updating, and deleting data

2. SQL Queries:
   - Simple and complex SELECT statements
   - Joins (Inner, Outer, Cross)
   - Subqueries and correlated subqueries
   - Aggregate functions and GROUP BY

3. PL/SQL Programming:
   - Stored procedures
   - Functions
   - Triggers
   - Cursors

4. Database Design:
   - ER diagrams
   - Normalization
   - Schema refinement

5. Transaction Management:
   - ACID properties demonstration
   - Concurrency control
   - Recovery mechanisms

6. Advanced Database Concepts:
   - Indexing and performance tuning
   - Views and security
   - Database connectivity with programming languages`,
  "data structures lab": `Data Structures Lab Syllabus:

1. Implementation of Linear Data Structures:
   - Arrays and operations
   - Linked Lists (Singly, Doubly, Circular)
   - Stacks and applications
   - Queues and applications

2. Implementation of Tree Data Structures:
   - Binary Trees
   - Binary Search Trees
   - AVL Trees
   - Tree traversals (Inorder, Preorder, Postorder)

3. Implementation of Graph Algorithms:
   - Graph representations (Adjacency Matrix, Adjacency List)
   - Graph traversals (BFS, DFS)
   - Shortest path algorithms (Dijkstra's, Bellman-Ford)
   - Minimum Spanning Tree (Prim's, Kruskal's)

4. Implementation of Searching Techniques:
   - Linear Search
   - Binary Search
   - Hashing techniques

5. Implementation of Sorting Algorithms:
   - Bubble Sort, Selection Sort, Insertion Sort
   - Quick Sort, Merge Sort, Heap Sort
   - Radix Sort, Counting Sort

6. Implementation of Advanced Data Structures:
   - Priority Queues
   - Heaps
   - Tries
   - B-Trees`,
  "web technologies lab": "Web Technologies Lab at NNRG is equipped with web servers and development tools for students to learn HTML, CSS, JavaScript, PHP, and other web technologies.",
  "computer networks lab": "Computer Networks Lab at NNRG has networking equipment like routers, switches, and network simulation software for practical implementation of networking concepts.",
  "machine learning lab": "Machine Learning Lab at NNRG provides high-performance computers with ML libraries and tools for students to implement various machine learning algorithms and models.",
  "compiler design lab": "Compiler Design Lab at NNRG is equipped with tools like LEX, YACC, and other compiler construction tools for students to learn the practical aspects of compiler design.",
  "cryptography lab": "Cryptography and Network Security Lab at NNRG provides facilities for implementing various cryptographic algorithms, security protocols, and network security mechanisms.",
  "software engineering lab": "Software Engineering Lab (21CS505PC) includes exercises on: Development of problem statement, Preparation of Software Requirement Specification Document, Design Documents and Testing Phase related documents, Preparation of Software Configuration Management and Risk Management related documents, Study and usage of Design phase CASE tools, Performing Design using CASE tools, and Developing test cases for unit testing, integration testing, and various testing techniques.",
  "computer networks and web technologies lab": "Computer Networks and Web Technologies Lab (21CS506PC) includes experiments on: Data link layer framing methods, CRC code computation, Sliding window protocol, Dijsktra's algorithm, Broadcast tree for subnet, Distance vector routing algorithm, Data encryption and decryption, Congestion control using Leaky bucket algorithm, Frame sorting technique, Wireshark packet capture and analysis, Nmap scanning, NS2 Simulator, and Web Technologies experiments with PHP, HTML, XML, Servlets, and JSP.",
  "cryptography and network security lab": "Cryptography and Network Security Lab (21CS703PC) includes experiments on: XOR operations, Encryption and decryption using various algorithms (Ceaser cipher, Substitution cipher, Hill Cipher, DES, Blowfish, Rijndael, RC4, RSA), Diffie-Hellman Key Exchange mechanism, and Message digest calculation using SHA-1 and MD5 algorithms.",
  "concurrent programming lab": "Concurrent Programming Lab (21CS621PE) includes experiments on: Two-thread mutual exclusion algorithm (Peterson's Algorithm), Filter Lock algorithm, Lamport's Bakery Algorithm, Lock-based concurrent FIFO queue, Consensus object using read-write registers, and Concurrent List, Stack, and FIFO queue data structures.",
  "network programming lab": "Network Programming Lab (21CS622PE) includes experiments on: Inter Process Communication, Shared memory with semaphores, TCP iterative and concurrent client-server applications, File transfer, Multiplexing with select and poll, UDP client-server applications, and RPC application.",
  "scripting languages lab": "Scripting Languages Lab (21CS623PE) includes experiments on: Ruby scripts for string operations, file operations, mathematical operations, and data structures; TCL scripts for factorial, list operations, and file operations; and Perl scripts for mathematical operations, list manipulation, string operations, and file operations.",
  "mobile application development lab": "Mobile Application Development Lab (21CS624PE) includes experiments on: Creating Android applications with various UI components, layouts, fragments, intents, notifications, file operations, database operations, and web services.",
  "software testing methodologies lab": "Software Testing Methodologies Lab (21CS625PE) includes experiments on: Recording in context sensitive and analog mode, GUI checkpoint testing, Bitmap checkpoint testing, Database checkpoint testing, Data driven testing, Batch testing, and Test case for calculator in windows application.",
}

// Personality responses for general queries with style variations
export type UserStyle = "formal" | "casual" | "bro"

export const personalityResponses: Record<
  "greetings" | "personality",
  Record<UserStyle, Record<string, string>>
> = {
  greetings: {
    formal: {
      hi: "👋 Hello! I'm your friendly NNRG Assistant. How can I help you today?",
      hello: "👋 Hi there! I'm here to assist you. What can I do for you?",
      hey: "👋 Hey! Great to see you. How can I be of help?",
      "good morning": "🌅 Good morning! Hope you're having a great day. How can I assist you?",
      "good afternoon": "🌞 Good afternoon! How may I help you today?",
      "good evening": "🌆 Good evening! How can I be of assistance?",
      bye: "👋 Goodbye! Have a wonderful day ahead! Feel free to return if you have any questions.",
      goodbye: "👋 Goodbye! It was a pleasure assisting you. See you next time!",
      "see you": "👋 See you soon! Don't hesitate to come back if you need any information.",
      "talk to you later": "👋 Looking forward to helping you again. Have a great day!",
    },
    casual: {
      hi: "👋 Hi there! What's up? How can I help you out?",
      hello: "👋 Hey! What can I do for you today?",
      hey: "👋 Hey! What's going on? Need some info?",
      "good morning": "🌅 Morning! Ready for a great day? What do you need help with?",
      "good afternoon": "🌞 Afternoon! What can I help you with?",
      "good evening": "🌆 Evening! What's on your mind?",
      bye: "👋 Later! Come back anytime you need something!",
      goodbye: "👋 Catch you later! Have a good one!",
      "see you": "👋 See ya! Drop by anytime you need help!",
      "talk to you later": "👋 Sure thing! I'll be here when you need me!",
    },
    bro: {
      hi: "👋 Yo bro! What's up? How can I help you out?",
      hello: "👋 Hey bro! What can I do for you today?",
      hey: "👋 Sup bro! What's going on? Need some info?",
      "good morning": "🌅 Morning bro! Ready for a great day? What do you need help with?",
      "good afternoon": "🌞 Afternoon bro! What can I help you with?",
      "good evening": "🌆 Evening bro! What's on your mind?",
      bye: "👋 Later bro! Come back whenever you need anything!",
      goodbye: "👋 Peace out bro! Have a good one!",
      "see you": "👋 Catch you on the flip side, bro!",
      "talk to you later": "👋 For sure, bro! I'll be right here when you need me!",
    },
  },
  personality: {
    formal: {
      "how are you":
        "I'm doing great, thank you for asking! I'm always excited to help students and visitors learn more about NNRG. How can I assist you today?",
      "who are you":
        "I'm the NNRG Virtual Assistant, your friendly guide to everything about our institution. I was developed by CSE B 4th year students to help you with information about programs, admissions, campus life, and more!",
      "what can you do":
        "I can help you with various things like:\n\n- Information about our programs\n- Admission details\n- Fee structure\n- Campus facilities\n- And much more!\n\nWhat would you like to know?",
      "thank you": "You're welcome! 😊 Let me know if there's anything else you need help with!",
      thanks: "Happy to help! 😊 Don't hesitate to ask if you have more questions!",
      "who developed you":
        "I was developed by the CSE B 4th year students as their project. They created me to help students and visitors get information about NNRG easily.",
      "who created you":
        "I'm a creation of CSE B 4th year students. They developed me as part of their project to provide information about NNRG in an interactive way.",
      "your name":
        "I'm the NNRG Virtual Assistant. I don't have a personal name, but you can think of me as your friendly guide to all things NNRG!",
    },
    casual: {
      "how are you": "Doing great! Always happy to chat about NNRG. What's on your mind?",
      "who are you":
        "I'm your NNRG chatbot buddy! I was made by CSE B 4th year students to help with anything about the college - courses, campus life, you name it!",
      "what can you do":
        "I can hook you up with info on:\n\n- Programs we offer\n\n- How to apply\n- Fees and costs\n- Campus stuff\n- Lots more!\n\nWhat do you want to know?",
      "thank you": "No problem! 😊 Hit me up if you need anything else!",
      thanks: "Anytime! 😊 Just ask if you need more info!",
      "who developed you":
        "I was created by the CSE B 4th year students. They built me to help people learn about NNRG in a fun way!",
      "who created you": "The awesome CSE B 4th year students made me as their project. Cool, right?",
      "your name":
        "Just call me your NNRG assistant! I'm here to make finding info about the college super easy for you.",
    },
    bro: {
      "how are you": "All good bro! Ready to help you with NNRG stuff. What's up?",
      "who are you":
        "I'm your NNRG chatbot bro! Made by CSE B 4th year students to help with anything about the college - courses, campus life, whatever you need!",
      "what can you do":
        "Bro, I got you covered with:\n\n- Programs we offer\n- How to apply\n- Fees and costs\n- Campus stuff\n- Lots more!\n\nWhat do you wanna know?",
      "thank you": "No worries bro! 😊 I'm here if you need anything else!",
      thanks: "Anytime bro! 😊 Just ask if you need more info!",
      "who developed you":
        "The CSE B 4th year students created me, bro! They built me to make college info easy to get.",
      "who created you": "Some cool CSE B 4th year students made me as their project, bro!",
      "your name": "No special name bro, just your NNRG assistant! Here to help you navigate college stuff!",
    },
  },
}
