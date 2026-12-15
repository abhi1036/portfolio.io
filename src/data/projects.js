export const projects = [
  {
    slug: "aws-two-tier-web-database",
    number: "01",
    title: "AWS Two-Tier Web & Database Server",
    category: "AWS · Networking · Linux",
    status: "Completed lab",
    featured: true,
    summary:
      "A two-tier deployment separating a public PHP web server from a private MySQL database server inside an AWS VPC.",
    overview:
      "This project demonstrates how to separate an application tier from a database tier and control communication between them using private networking and security groups.",
    problem:
      "A web application should not expose its database directly to the public internet. The database tier needs to accept traffic only from the application server, while the web tier remains reachable by users.",
    solution:
      "Deployed Apache and PHP on a public EC2 instance and MySQL on a separate private EC2 instance. Configured VPC networking, routing, NAT access for private resources, and security-group rules restricting MySQL traffic to the web tier.",
    architecture: [
      "Internet user",
      "Public subnet — EC2 web server (Apache + PHP)",
      "Private subnet — EC2 database server (MySQL)",
    ],
    architectureImage:
      "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/architecture/architecture.svg",
    highlights: [
      "Separated web and database tiers across public and private subnets.",
      "Configured VPC routing and NAT Gateway connectivity.",
      "Restricted inbound MySQL TCP 3306 access using security groups.",
      "Created a host-restricted, read-only database user named student_reader.",
      "Imported the university database schema and verified remote queries.",
      "Validated the full browser-to-PHP-to-MySQL request flow.",
    ],
    stack: ["AWS EC2", "VPC", "Public & private subnets", "NAT Gateway", "Security Groups", "Linux", "Apache", "PHP", "MySQL"],
    lessons: [
      "Why databases should remain private and accept only necessary inbound traffic.",
      "How subnet routing and NAT affect private-instance connectivity.",
      "How MySQL bind addresses, users, host restrictions and grants work together.",
      "How to troubleshoot connectivity across application and database tiers.",
    ],
    repo: "https://github.com/abhi1036/aws-two-tier-web-database",
    gallery: [
      { title: "VPC and subnets", src: "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/screenshots/01-vpc-and-subnets.webp" },
      { title: "EC2 instances", src: "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/screenshots/02-ec2-instances.webp" },
      { title: "Security groups", src: "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/screenshots/03-security-groups.webp" },
      { title: "Web application", src: "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/screenshots/04-web-application.webp" },
      { title: "Database records", src: "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/screenshots/05-database-records.webp" },
      { title: "Private connectivity", src: "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/screenshots/06-private-connectivity.webp" },
      { title: "Route tables", src: "https://raw.githubusercontent.com/abhi1036/aws-two-tier-web-database/main/screenshots/07-route-tables.webp" },
    ],
  },
  {
    slug: "aws-high-availability-web-app",
    number: "02",
    title: "AWS High Availability Web Application",
    category: "AWS · High Availability · Operations",
    status: "Completed lab",
    featured: true,
    summary:
      "A scalable web application architecture using an Application Load Balancer and EC2 Auto Scaling.",
    overview:
      "Designed and deployed a marketplace-style web application across EC2 instances, with an Application Load Balancer distributing incoming HTTP traffic.",
    problem:
      "A single web server can become a point of failure and may struggle when traffic increases. The application needs health checks and the ability to scale across instances.",
    solution:
      "Used a Launch Template and Auto Scaling Group behind an Application Load Balancer. Configured target-group health checks and integrated supporting services for storage, database, monitoring and auditing.",
    architecture: [
      "Users",
      "Application Load Balancer",
      "Target Group",
      "Auto Scaling Group",
      "EC2 web instances",
    ],
    architectureImage:
      "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/architecture.png",
    highlights: [
      "Created a custom VPC with public subnets and internet routing.",
      "Configured EC2 Launch Templates and an Auto Scaling Group.",
      "Registered instances behind an Application Load Balancer.",
      "Configured target-group health checks and HTTP listener routing.",
      "Practiced RDS for MySQL and S3 Cross-Region Replication.",
      "Configured CloudWatch alarms, SNS notifications and CloudTrail auditing.",
    ],
    stack: ["AWS EC2", "ALB", "Target Groups", "Auto Scaling", "Launch Templates", "VPC", "RDS", "S3", "CloudWatch", "SNS", "CloudTrail"],
    lessons: [
      "How load balancers route requests to healthy targets.",
      "How Auto Scaling maintains the desired EC2 capacity.",
      "How security groups and subnet routing affect application availability.",
      "How monitoring and audit services support operations.",
    ],
    repo: "https://github.com/abhi1036/aws-high-availability-web-app",
    gallery: [
      { title: "Marketplace homepage", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/01-marketplace-homepage.png" },
      { title: "Application Load Balancer", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/02-application-load-balancer.png" },
      { title: "Healthy target group", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/03-target-group-healthy.png" },
      { title: "EC2 instances", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/04-ec2-instances.png" },
      { title: "Traffic distribution", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/05-traffic-distribution.png" },
      { title: "Auto Scaling Group", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/06-auto-scaling-group.png" },
      { title: "Launch Template", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/07-launch-template.png" },
      { title: "RDS MySQL database", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/08-rds-mysql-database.png" },
      { title: "S3 buckets", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/10-s3-buckets.png" },
      { title: "S3 Cross-Region Replication", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/11-s3-cross-region-replication.png" },
      { title: "CloudWatch dashboard", src: "https://raw.githubusercontent.com/abhi1036/aws-high-availability-web-app/main/screenshots/12-cloudwatch-dashboard.png" },
    ],
  },
  {
    slug: "terraguard-climate-risk-tracker",
    number: "03",
    title: "TerraGuard — Climate Risk Tracker",
    category: "Web · Geospatial · NASA",
    status: "Completed",
    featured: false,
    summary:
      "A climate-risk tracking experience combining geospatial visualization with NASA data.",
    overview:
      "Built as part of NASA Space Apps Challenge 2025, TerraGuard brings climate-related data into an interactive map-based experience.",
    problem:
      "Climate and environmental information can be difficult to explore when data is spread across sources and presented without geographic context.",
    solution:
      "Developed a React interface with Leaflet mapping and a Node.js backend, integrating the NASA POWER API for climate data.",
    architecture: ["React frontend", "Node.js backend", "NASA POWER API", "Leaflet map"],
    highlights: [
      "Built an interactive map interface using Leaflet.",
      "Integrated climate data from NASA POWER API.",
      "Connected frontend and backend services.",
      "Participated in NASA Space Apps Challenge 2025.",
    ],
    stack: ["React", "Node.js", "Leaflet", "NASA POWER API", "JavaScript"],
    lessons: [
      "Working with external APIs and structured data.",
      "Building map-based interfaces and geospatial interactions.",
      "Collaborating and delivering within a hackathon environment.",
    ],
    repo: "",
  },
  {
    slug: "linux-administration-labs",
    number: "04",
    title: "Linux Administration Labs",
    category: "Linux · System Administration",
    status: "Ongoing practice",
    featured: false,
    summary:
      "Hands-on Linux practice covering users, groups, permissions, SSH, processes and basic server operations.",
    overview:
      "A collection of practical labs used to build confidence with Linux administration and server troubleshooting.",
    problem:
      "Cloud infrastructure depends on operating-system fundamentals. Understanding Linux administration is essential for deploying and maintaining workloads.",
    solution:
      "Practiced Linux commands and administration workflows in Ubuntu on WSL, including permissions, user and group management, SSH and shell scripting.",
    architecture: ["Windows host", "WSL 2", "Ubuntu Linux environment", "Command-line administration"],
    highlights: [
      "Practiced Linux filesystem navigation and command-line tools.",
      "Managed users, groups and file permissions.",
      "Worked with SSH connectivity and key-based access.",
      "Created and executed shell scripts for administration tasks.",
      "Practiced troubleshooting common Linux environment issues.",
    ],
    stack: ["Linux", "Ubuntu", "WSL 2", "Bash", "SSH", "Git"],
    lessons: [
      "How Linux permissions and ownership control access.",
      "How users and groups support system administration.",
      "How SSH enables secure remote administration.",
      "How shell scripts automate repeatable tasks.",
    ],
    repo: "",
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
