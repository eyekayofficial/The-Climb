export interface Question {
  id: number
  question: string
  options: string[]
  correct: number
  explanation: string
}

export const kubernetesQuestions: Question[] = [
  {
    id: 1,
    question: "What is the smallest deployable unit in Kubernetes?",
    options: ["Container", "Pod", "Node", "Deployment"],
    correct: 1,
    explanation: "A Pod is the smallest deployable unit in Kubernetes. It wraps one or more containers that share network and storage resources.",
  },
  {
    id: 2,
    question: "Which Kubernetes component is responsible for scheduling Pods onto nodes?",
    options: ["kube-apiserver", "kube-controller-manager", "kube-scheduler", "kubelet"],
    correct: 2,
    explanation: "The kube-scheduler watches for newly created Pods with no assigned node and selects the best node for them to run on.",
  },
  {
    id: 3,
    question: "What does a Kubernetes Deployment manage?",
    options: [
      "Individual containers",
      "ReplicaSets and rolling updates",
      "Persistent storage",
      "Network policies",
    ],
    correct: 1,
    explanation: "A Deployment manages ReplicaSets and provides declarative updates for Pods, including rolling updates and rollback capabilities.",
  },
  {
    id: 4,
    question: "What type of Kubernetes Service exposes an application on a static port on each Node?",
    options: ["ClusterIP", "LoadBalancer", "NodePort", "ExternalName"],
    correct: 2,
    explanation: "NodePort exposes the Service on each Node's IP at a static port (default range 30000–32767), making it accessible from outside the cluster.",
  },
  {
    id: 5,
    question: "What is etcd in a Kubernetes cluster?",
    options: [
      "A container runtime",
      "A distributed key-value store for cluster state",
      "A load balancer",
      "A monitoring tool",
    ],
    correct: 1,
    explanation: "etcd is a consistent and highly-available key-value store used as Kubernetes' primary data store for all cluster data and state.",
  },
  {
    id: 6,
    question: "What Kubernetes object stores non-sensitive configuration data as key-value pairs?",
    options: ["Secret", "ConfigMap", "Volume", "Annotation"],
    correct: 1,
    explanation: "A ConfigMap stores non-sensitive configuration data as key-value pairs. Pods can consume ConfigMaps as environment variables, command-line arguments, or config files.",
  },
  {
    id: 7,
    question: "Which object would you use to store sensitive data like passwords or API keys in Kubernetes?",
    options: ["ConfigMap", "Annotation", "Secret", "Label"],
    correct: 2,
    explanation: "Secrets store sensitive data such as passwords, OAuth tokens, and SSH keys. They are base64-encoded and can be mounted into Pods.",
  },
  {
    id: 8,
    question: "What is a Kubernetes Namespace used for?",
    options: [
      "Routing network traffic between pods",
      "Isolating resources within a single cluster into virtual sub-clusters",
      "Persisting data across pod restarts",
      "Defining container images",
    ],
    correct: 1,
    explanation: "Namespaces provide a mechanism for isolating groups of resources within a single cluster. They allow multiple teams to share a cluster with separate environments.",
  },
  {
    id: 9,
    question: "What does a DaemonSet ensure?",
    options: [
      "Exactly one Pod runs in the cluster",
      "A copy of a Pod runs on every (or selected) node",
      "Pods are scheduled based on resource requests",
      "Pods are restarted after failure",
    ],
    correct: 1,
    explanation: "A DaemonSet ensures that all (or some) nodes run a copy of a Pod. It's commonly used for cluster-level logging, monitoring agents, and network plugins.",
  },
  {
    id: 10,
    question: "What is a StatefulSet best suited for?",
    options: [
      "Stateless web applications",
      "Batch jobs that run to completion",
      "Applications that require stable network identities and persistent storage",
      "Background cron-style tasks",
    ],
    correct: 2,
    explanation: "StatefulSets are designed for stateful applications like databases. They provide stable network identities, stable storage, and ordered deployment/scaling.",
  },
  {
    id: 11,
    question: "What is the purpose of a Kubernetes Ingress resource?",
    options: [
      "Manage persistent volumes",
      "Expose HTTP/HTTPS routes from outside the cluster to Services",
      "Define resource quotas",
      "Store secrets securely",
    ],
    correct: 1,
    explanation: "An Ingress exposes HTTP and HTTPS routes from outside the cluster to Services within the cluster. It can provide SSL termination, name-based virtual hosting, and path-based routing.",
  },
  {
    id: 12,
    question: "What does a liveness probe do in Kubernetes?",
    options: [
      "Checks if a container is ready to accept traffic",
      "Determines when to restart a container",
      "Validates resource limits",
      "Monitors CPU usage",
    ],
    correct: 1,
    explanation: "A liveness probe tells Kubernetes when to restart a container. If the liveness probe fails, Kubernetes kills the container and restarts it.",
  },
  {
    id: 13,
    question: "What is the difference between a liveness probe and a readiness probe?",
    options: [
      "They are identical in function",
      "Liveness restarts the container; readiness controls whether it receives traffic",
      "Readiness restarts the container; liveness controls traffic",
      "Liveness applies to nodes; readiness applies to pods",
    ],
    correct: 1,
    explanation: "Liveness probes restart unhealthy containers. Readiness probes control whether a Pod receives traffic — a failing readiness probe removes the Pod from Service endpoints.",
  },
  {
    id: 14,
    question: "What is a PersistentVolumeClaim (PVC)?",
    options: [
      "A storage class definition",
      "A request by a Pod for a specific amount of storage",
      "A type of Secret for storage credentials",
      "A backup strategy for pod data",
    ],
    correct: 1,
    explanation: "A PVC is a request for storage by a user. It's similar to a Pod: Pods consume node resources while PVCs consume PersistentVolume resources.",
  },
  {
    id: 15,
    question: "What tool is used to package and deploy Kubernetes applications using charts?",
    options: ["kubectl", "kubeadm", "Helm", "kops"],
    correct: 2,
    explanation: "Helm is the package manager for Kubernetes. It uses 'charts' — packages of pre-configured Kubernetes resources — to deploy applications consistently.",
  },
  {
    id: 16,
    question: "Which Kubernetes object is used to run a Pod until a task completes successfully?",
    options: ["Deployment", "DaemonSet", "Job", "StatefulSet"],
    correct: 2,
    explanation: "A Job creates one or more Pods and ensures that a specified number of them successfully terminate. Jobs are used for batch processing and one-time tasks.",
  },
  {
    id: 17,
    question: "What is a ReplicaSet responsible for?",
    options: [
      "Storing replica data",
      "Maintaining a stable set of replica Pods running at any given time",
      "Replicating storage volumes",
      "Managing node replicas",
    ],
    correct: 1,
    explanation: "A ReplicaSet maintains a stable set of replica Pods running at any given time. If Pods fail, the ReplicaSet creates new ones to reach the desired count.",
  },
  {
    id: 18,
    question: "What is the Control Plane in Kubernetes?",
    options: [
      "The worker nodes that run application workloads",
      "The set of components that manage the overall cluster state and make global decisions",
      "The network plugin for pod communication",
      "The storage layer for persistent data",
    ],
    correct: 1,
    explanation: "The Control Plane comprises components (API server, scheduler, controller manager, etcd) that make global decisions about the cluster such as scheduling and responding to cluster events.",
  },
  {
    id: 19,
    question: "What does the `kubectl apply -f` command do?",
    options: [
      "Deletes the resources defined in the file",
      "Applies the configuration from the file, creating or updating resources",
      "Validates the YAML syntax only",
      "Forces a restart of the specified resources",
    ],
    correct: 1,
    explanation: "`kubectl apply -f` creates or updates Kubernetes resources defined in the provided YAML/JSON file using a declarative approach.",
  },
  {
    id: 20,
    question: "What is a NetworkPolicy in Kubernetes used for?",
    options: [
      "Assigning IP addresses to pods",
      "Controlling which pods can communicate with each other and with external endpoints",
      "Defining DNS entries for services",
      "Setting bandwidth limits per pod",
    ],
    correct: 1,
    explanation: "NetworkPolicies act as a firewall for pods. They specify how groups of pods can communicate with each other and with external network endpoints.",
  },
]
