export type SkillCategory = {
  category: string
  emphasis: 'primary' | 'secondary'
  skills: string[]
}

export const skills: SkillCategory[] = [
  {
    category: 'Cloud — AWS',
    emphasis: 'primary',
    skills: ['AWS', 'EC2', 'VPC', 'IAM', 'S3', 'RDS', 'Route 53', 'Load Balancing', 'Auto Scaling'],
  },
  {
    category: 'Containers',
    emphasis: 'primary',
    skills: ['Docker', 'Docker Compose'],
  },
  {
    category: 'Orchestration',
    emphasis: 'primary',
    skills: ['Kubernetes', 'K3s', 'Traefik', 'MetalLB'],
  },
  {
    category: 'Automation & OS',
    emphasis: 'primary',
    skills: ['Ansible', 'CI/CD Concepts', 'Linux'],
  },
  {
    category: 'Programming',
    emphasis: 'secondary',
    skills: ['Python', 'C', 'C++', 'JavaScript'],
  },
  {
    category: 'Full Stack',
    emphasis: 'secondary',
    skills: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    category: 'AI / ML',
    emphasis: 'secondary',
    skills: ['TensorFlow', 'EfficientNetB0', 'MediaPipe', 'MoveNet', 'Firebase'],
  },
]
