export type Project = {
  id: string
  title: string
  category: 'cloud' | 'dev'
  description: string
  tech: string[]
  details: string[]
  github?: string
}

export const projects: Project[] = [
  {
    id: 'microservices',
    title: 'Shopping Microservices Application',
    category: 'cloud',
    description:
      'A hands-on microservices implementation with four independent Node.js services deployed on a K3s Kubernetes cluster with Traefik ingress routing.',
    tech: ['Node.js', 'Docker', 'Kubernetes', 'K3s', 'Traefik', 'MongoDB'],
    details: [
      'Built four Node.js/Express microservices: User API, Auth API, Cart API, Order API',
      'Containerized each service using Docker with optimized images',
      'Used Docker Compose for local development workflow',
      'Deployed to a K3s Kubernetes cluster with Deployments and ClusterIP Services',
      'Configured Traefik ingress with path-based routing',
    ],
  },
  {
    id: 'k8s-admin',
    title: 'Kubernetes Cluster Administration',
    category: 'cloud',
    description:
      'Hands-on Kubernetes cluster administration covering orchestration, storage, networking and load balancing on a self-managed K3s cluster.',
    tech: ['Kubernetes', 'K3s', 'Docker', 'Traefik', 'MetalLB'],
    details: [
      'Configured a three-node K3s cluster (1 master, 2 workers)',
      'Practiced Deployments, Services, and StatefulSets',
      'Worked with Persistent Volumes and Persistent Volume Claims',
      'Explored MetalLB for bare-metal load balancing',
      'Configured Traefik as the cluster ingress controller',
    ],
  },
  {
    id: 'aws-infra',
    title: 'AWS Infrastructure & Networking',
    category: 'cloud',
    description:
      'Comprehensive hands-on AWS cloud infrastructure and networking exercises covering VPC design, compute, storage, and traffic management.',
    tech: ['AWS', 'EC2', 'VPC', 'IAM', 'S3', 'RDS', 'Route 53', 'ALB', 'NLB'],
    details: [
      'VPC and subnet configuration with Internet Gateway and NAT Gateway',
      'Route tables, VPC Peering, and Security Group configuration',
      'Application Load Balancers and Network Load Balancers',
      'Auto Scaling Groups with Launch Templates',
      'Route 53 DNS configuration and routing policies',
    ],
  },
  {
    id: 'recyclevision',
    title: 'RecycleVision',
    category: 'dev',
    description:
      'An intelligent waste classification platform using fine-tuned deep learning, supporting 12 waste categories with a GIS-based municipal dispatch concept.',
    tech: ['Python', 'TensorFlow', 'EfficientNetB0', 'Computer Vision', 'GIS'],
    details: [
      'Fine-tuned EfficientNetB0 for multi-class waste classification',
      'Supports 12 waste categories with 96.99% reported accuracy',
      'Includes a GIS-based municipal waste dispatch matching concept',
    ],
  },
  {
    id: 'librabot',
    title: 'LibraBot',
    category: 'dev',
    description:
      'An AI-powered library assistant robot with LiDAR-based autonomous mapping and navigation using ROS 2 and SLAM.',
    tech: ['ROS 2 Jazzy', 'LiDAR', 'SLAM Toolbox', 'ESP32', 'Robotics'],
    details: [
      'LiDAR-based environment mapping and SLAM exploration',
      'ROS 2 Jazzy integration for robot middleware',
      'ESP32-based motor control and actuation',
    ],
  },
  {
    id: 'smartq',
    title: 'SmartQ',
    category: 'dev',
    description: 'A MERN-stack smart queue management application for streamlined service flow and wait-time reduction.',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    details: ['Full-stack MERN application', 'Real-time queue state management', 'RESTful API design with Express.js'],
  },
  {
    id: 'athlete',
    title: 'Athlete Talent Assessment',
    category: 'dev',
    description:
      'A sports talent assessment application using computer vision and pose estimation to evaluate athletic performance metrics.',
    tech: ['MediaPipe', 'MoveNet', 'Firebase', 'React'],
    details: [
      'Pose estimation using MediaPipe and MoveNet',
      'Real-time performance metric extraction',
      'Firebase backend for data persistence and auth',
    ],
  },
]
