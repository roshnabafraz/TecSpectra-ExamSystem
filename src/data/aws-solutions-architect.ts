import { Question } from "./types";

export const awsSolutionsArchitectQuestions: Question[] = [
    {
        id: 1,
        text: "You are designing a solution for a company that requires a database with single-digit millisecond latency for a mobile application. Which AWS service should you choose?",
        options: ["Amazon RDS", "Amazon DynamoDB", "Amazon Redshift", "Amazon Aurora"],
        correctAnswer: 1,
        explanation: "Amazon DynamoDB is a key-value and document database that delivers single-digit millisecond performance at any scale."
    },
    {
        id: 2,
        text: "A company wants to store data that is rarely accessed but must be available immediately when needed. Which S3 storage class is most cost-effective?",
        options: ["S3 Standard", "S3 Intelligent-Tiering", "S3 Standard-IA", "S3 Glacier"],
        correctAnswer: 2,
        explanation: "S3 Standard-IA is for data that is accessed less frequently, but requires rapid access when needed."
    },
    {
        id: 3,
        text: "Which AWS service is used to decouple applications by using a message queue?",
        options: ["Amazon SNS", "Amazon SQS", "Amazon SES", "AWS Step Functions"],
        correctAnswer: 1,
        explanation: "Amazon Simple Queue Service (SQS) is a fully managed message queuing service that enables you to decouple and scale microservices, distributed systems, and serverless applications."
    },
    {
        id: 4,
        text: "You need to ensure that your EC2 instances are distributed across different underlying hardware to minimize the risk of correlated failures. Which placement group should you use?",
        options: ["Cluster", "Spread", "Partition", "Region"],
        correctAnswer: 1,
        explanation: "Spread placement groups place instances on distinct racks, reducing the risk of simultaneous failure."
    },
    {
        id: 5,
        text: "Which service allows you to run code without provisioning or managing servers?",
        options: ["Amazon EC2", "AWS Lambda", "Amazon ECS", "AWS Elastic Beanstalk"],
        correctAnswer: 1,
        explanation: "AWS Lambda is a serverless compute service that lets you run code without provisioning or managing servers."
    },
    {
        id: 6,
        text: "A company needs to migrate a large amount of data (50TB) to AWS quickly, but has limited internet bandwidth. Which service should they use?",
        options: ["AWS Direct Connect", "AWS Snowball", "S3 Transfer Acceleration", "AWS VPN"],
        correctAnswer: 1,
        explanation: "AWS Snowball is a data migration device used to move terabytes or petabytes of data to AWS."
    },
    {
        id: 7,
        text: "Which AWS service provides a content delivery network (CDN) to improve read performance for users globally?",
        options: ["Amazon Route 53", "Amazon CloudFront", "AWS Global Accelerator", "Amazon S3"],
        correctAnswer: 1,
        explanation: "Amazon CloudFront is a fast content delivery network (CDN) service that securely delivers data, videos, applications, and APIs to customers globally with low latency, high transfer speeds."
    },
    {
        id: 8,
        text: "You need to secure your VPC by filtering traffic at the subnet level. Which feature should you use?",
        options: ["Security Groups", "Network ACLs", "VPC Peering", "Internet Gateway"],
        correctAnswer: 1,
        explanation: "Network ACLs act as a firewall for associated subnets, controlling both inbound and outbound traffic at the subnet level."
    },
    {
        id: 9,
        text: "Which service can be used to host a static website?",
        options: ["Amazon EC2", "Amazon S3", "AWS Lambda", "Amazon RDS"],
        correctAnswer: 1,
        explanation: "You can host a static website on Amazon S3."
    },
    {
        id: 10,
        text: "A company wants to monitor the CPU utilization of their EC2 instances. Which service should they use?",
        options: ["AWS CloudTrail", "Amazon CloudWatch", "AWS Config", "Amazon Inspector"],
        correctAnswer: 1,
        explanation: "Amazon CloudWatch is a monitoring and observability service that provides data and actionable insights (including CPU utilization) for AWS resources."
    },
    {
        id: 11,
        text: "Which AWS service allows you to create private connections between your VPC and supported AWS services without using the public internet?",
        options: ["VPC Peering", "AWS PrivateLink", "VPN Gateway", "Internet Gateway"],
        correctAnswer: 1,
        explanation: "AWS PrivateLink provides private connectivity between VPCs, AWS services, and your on-premises networks, without exposing your traffic to the public internet."
    },
    {
        id: 12,
        text: "You have a relational database that requires high availability and automatic failover. Which deployment option should you choose for Amazon RDS?",
        options: ["Read Replicas", "Multi-AZ", "Global Tables", "Provisioned IOPS"],
        correctAnswer: 1,
        explanation: "Multi-AZ deployments for Amazon RDS provide high availability and failover support for DB instances."
    },
    {
        id: 13,
        text: "Which pricing model is best for a steady-state workload with predictable usage for a 1-year term?",
        options: ["On-Demand Instances", "Spot Instances", "Reserved Instances", "Dedicated Hosts"],
        correctAnswer: 2,
        explanation: "Reserved Instances provide a significant discount (up to 75%) compared to On-Demand pricing and provide a capacity reservation when used in a specific Availability Zone."
    },
    {
        id: 14,
        text: "A company wants to store objects and needs to ensure that they cannot be deleted or overwritten for a fixed amount of time. What feature should be used?",
        options: ["S3 Versioning", "S3 Object Lock", "MFA Delete", "Bucket Policies"],
        correctAnswer: 1,
        explanation: "S3 Object Lock enables you to store objects using a Write Once Read Many (WORM) model."
    },
    {
        id: 15,
        text: "Which AWS service helps you to manage encryption keys?",
        options: ["AWS IAM", "AWS KMS", "AWS Secrets Manager", "AWS Shield"],
        correctAnswer: 1,
        explanation: "AWS Key Management Service (KMS) makes it easy for you to create and manage cryptographic keys and control their use across a wide range of AWS services and in your applications."
    },
    {
        id: 16,
        text: "You are hosting a web application on EC2 instances behind an Application Load Balancer. You want to terminate SSL/TLS connections at the load balancer. What is this process called?",
        options: ["SSL Bridging", "SSL Offloading", "SSL Tunneling", "SSL Passthrough"],
        correctAnswer: 1,
        explanation: "SSL Offloading (or termination) decrypts the traffic at the load balancer and sends it to the backend instances in plain text."
    },
    {
        id: 17,
        text: "Which AWS service provides protection against Distributed Denial of Service (DDoS) attacks?",
        options: ["AWS WAF", "AWS Shield", "Amazon GuardDuty", "AWS Firewall Manager"],
        correctAnswer: 1,
        explanation: "AWS Shield is a managed Distributed Denial of Service (DDoS) protection service that safeguards applications running on AWS."
    },
    {
        id: 18,
        text: "A company needs to enforce compliance policies and track configuration changes for AWS resources. Which service is appropriate?",
        options: ["AWS CloudTrail", "AWS Config", "Amazon CloudWatch", "AWS Trusted Advisor"],
        correctAnswer: 1,
        explanation: "AWS Config is a service that enables you to assess, audit, and evaluate the configurations of your AWS resources."
    },
    {
        id: 19,
        text: "Which routing policy in Route 53 is best for routing traffic to the resource with the best network latency?",
        options: ["Simple Routing", "Weighted Routing", "Latency Routing", "Failover Routing"],
        correctAnswer: 2,
        explanation: "Latency Routing allows you to route traffic based on the lowest network latency for your end user."
    },
    {
        id: 20,
        text: "You have an application that requires a shared file system that can be accessed by multiple Linux EC2 instances simultaneously. Which storage service should you use?",
        options: ["Amazon EBS", "Amazon EFS", "Amazon S3", "Amazon Glacier"],
        correctAnswer: 1,
        explanation: "Amazon Elastic File System (Amazon EFS) provides a simple, scalable, fully managed elastic NFS file system for use with AWS Cloud services and on-premises resources."
    },
    {
        id: 21,
        text: "Which component attaches to an EC2 instance to allow it to communicate with the internet?",
        options: ["NAT Gateway", "Internet Gateway", "Route Table", "Elastic IP"],
        correctAnswer: 1,
        explanation: "An Internet Gateway is a horizontally scaled, redundant, and highly available VPC component that allows communication between your VPC and the internet."
    },
    {
        id: 22,
        text: "You need a fully managed graph database service. Which AWS service should you choose?",
        options: ["Amazon RDS", "Amazon DynamoDB", "Amazon Neptune", "Amazon ElastiCache"],
        correctAnswer: 2,
        explanation: "Amazon Neptune is a fast, reliable, fully managed graph database service that makes it easy to build and run applications that work with highly connected datasets."
    },
    {
        id: 23,
        text: "Which feature of a VPC allows you to filter traffic at the instance level?",
        options: ["Network ACLs", "Security Groups", "Route Tables", "Subnets"],
        correctAnswer: 1,
        explanation: "Security Groups act as a virtual firewall for your instance to control inbound and outbound traffic."
    },
    {
        id: 24,
        text: "A company wants to automate the deployment of infrastructure using code (IaC). Which AWS service allows this using JSON or YAML templates?",
        options: ["AWS CloudFormation", "AWS CodeDeploy", "AWS OpsWorks", "AWS Elastic Beanstalk"],
        correctAnswer: 0,
        explanation: "AWS CloudFormation gives you an easy way to model a collection of related AWS and third-party resources, provision them quickly and consistently, and manage them throughout their lifecycles, by treating infrastructure as code."
    },
    {
        id: 25,
        text: "Which service enables you to centrally manage access to multiple AWS accounts and applications?",
        options: ["AWS IAM", "AWS Organizations", "AWS SSO (IAM Identity Center)", "AWS Directory Service"],
        correctAnswer: 2,
        explanation: "AWS IAM Identity Center (successor to AWS Single Sign-On) helps you securely create or connect your workforce identities and manage their access centrally across AWS accounts and applications."
    },
    {
        id: 26,
        text: "You need to store key-value pairs for configuration data that can be retrieved at runtime. Which service is best suited?",
        options: ["AWS Systems Manager Parameter Store", "Amazon S3", "Amazon DynamoDB", "AWS Secrets Manager"],
        correctAnswer: 0,
        explanation: "AWS Systems Manager Parameter Store provides secure, hierarchical storage for configuration data management and secrets management."
    },
    {
        id: 27,
        text: "Which AWS service is a data warehousing solution that allows you to run complex SQL queries across petabytes of data?",
        options: ["Amazon RDS", "Amazon DynamoDB", "Amazon Redshift", "Amazon Athena"],
        correctAnswer: 2,
        explanation: "Amazon Redshift is a fast, scalable data warehouse that makes it simple and cost-effective to analyze all your data across your data warehouse and data lake."
    },
    {
        id: 28,
        text: "A company wants to improve the performance of their SQL database by caching frequently accessed data. Which service should they use?",
        options: ["Amazon CloudFront", "Amazon ElastiCache", "DAX", "Global Accelerator"],
        correctAnswer: 1,
        explanation: "Amazon ElastiCache allows you to seamlessly set up, run, and scale popular open-source compatible in-memory data stores in the cloud. It is commonly used to cache results from databases."
    },
    {
        id: 29,
        text: "Which S3 feature allows you to automatically transition objects to different storage classes based on age?",
        options: ["Cross-Region Replication", "S3 Lifecycle Policies", "S3 Object Lock", "S3 Storage Lens"],
        correctAnswer: 1,
        explanation: "S3 Lifecycle configuration allows you to specify the lifecycle management of objects in a bucket, such as transitioning to cheaper storage classes."
    },
    {
        id: 30,
        text: "You have a VPC with private subnets. Instances in these subnets need to access the internet for updates but should not be accessible from the internet. What should you use?",
        options: ["Internet Gateway", "NAT Gateway", "Egress-Only Internet Gateway", "VPN Connection"],
        correctAnswer: 1,
        explanation: "A NAT Gateway enables instances in a private subnet to connect to the internet or other AWS services, but prevents the internet from initiating a connection with those instances."
    },
    {
        id: 31,
        text: "Which AWS service allows you to run Docker containers on EC2 instances?",
        options: ["Amazon ECS", "AWS Lambda", "Amazon EKS", "AWS Fargate"],
        correctAnswer: 0,
        explanation: "Amazon Elastic Container Service (Amazon ECS) is a fully managed container orchestration service."
    },
    {
        id: 32,
        text: "You want to receive an email notification whenever your estimated AWS charges exceed a certain threshold. Which service's feature allows this?",
        options: ["AWS Cost Explorer", "AWS Budgets", "Trusted Advisor", "Cost and Usage Report"],
        correctAnswer: 1,
        explanation: "AWS Budgets allows you to set custom budgets that alert you when your costs or usage exceed (or are forecasted to exceed) your budgeted amount."
    },
    {
        id: 33,
        text: "What is the maximum execution duration for an AWS Lambda function?",
        options: ["5 minutes", "15 minutes", "1 hour", "Unlimited"],
        correctAnswer: 1,
        explanation: "The maximum execution time for an AWS Lambda function is 15 minutes."
    },
    {
        id: 34,
        text: "Which AWS service is used to record API calls for your account and deliver log files to you?",
        options: ["Amazon CloudWatch", "AWS CloudTrail", "AWS Config", "AWS X-Ray"],
        correctAnswer: 1,
        explanation: "AWS CloudTrail is a service that enables governance, compliance, operational auditing, and risk auditing of your AWS account. It logs API calls."
    },
    {
        id: 35,
        text: "You need a block storage service for use with Amazon EC2 instances. Which service should you use?",
        options: ["Amazon S3", "Amazon EBS", "Amazon EFS", "Amazon Glacier"],
        correctAnswer: 1,
        explanation: "Amazon Elastic Block Store (Amazon EBS) provides block level storage volumes for use with EC2 instances."
    },
    {
        id: 36,
        text: "Which AWS service helps you migrate databases to AWS easily and securely with minimal downtime?",
        options: ["AWS Snowball", "AWS Database Migration Service (DMS)", "AWS Migration Hub", "Schema Conversion Tool"],
        correctAnswer: 1,
        explanation: "AWS Database Migration Service (AWS DMS) helps you migrate databases to AWS quickly and securely."
    },
    {
        id: 37,
        text: "Which AWS support plan provides a 1-hour response time for system-down events?",
        options: ["Basic", "Developer", "Business", "Enterprise"],
        correctAnswer: 2,
        explanation: "The Business Support plan offers < 1 hour response time for Production System Down cases."
    },
    {
        id: 38,
        text: "You want to route traffic to different resources based on the geographic location of your users. Which Route 53 routing policy should you use?",
        options: ["Geolocation Routing", "Geoproximity Routing", "Latency Routing", "Weighted Routing"],
        correctAnswer: 0,
        explanation: "Geolocation routing lets you choose the resources that serve your traffic based on the geographic location of your users."
    },
    {
        id: 39,
        text: "Which AWS service can be used to run a serverless relational database?",
        options: ["Amazon RDS", "Amazon Aurora Serverless", "Amazon DynamoDB", "Amazon Redshift"],
        correctAnswer: 1,
        explanation: "Amazon Aurora Serverless is an on-demand, auto-scaling configuration for Amazon Aurora."
    },
    {
        id: 40,
        text: "What does IAM stand for?",
        options: ["Identity and Access Management", "Internal Access Management", "Internet Access Module", "Integrated Account Manager"],
        correctAnswer: 0,
        explanation: "IAM stands for Identity and Access Management."
    },
    {
        id: 41,
        text: "Which service allows you to trace and analyze requests as they travel through your microservices?",
        options: ["AWS CloudTrail", "AWS X-Ray", "Amazon CloudWatch", "AWS Config"],
        correctAnswer: 1,
        explanation: "AWS X-Ray helps developers analyze and debug production, distributed applications, such as those built using a microservices architecture."
    },
    {
        id: 42,
        text: "You need to store Docker container images. Which AWS service should you use?",
        options: ["Amazon ECR", "Amazon ECS", "Amazon S3", "AWS Lambda"],
        correctAnswer: 0,
        explanation: "Amazon Elastic Container Registry (ECR) is a fully managed Docker container registry."
    },
    {
        id: 43,
        text: "Which feature allows you to launch EC2 instances in a logically isolated section of the AWS Cloud?",
        options: ["Security Groups", "VPC", "Subnets", "Regions"],
        correctAnswer: 1,
        explanation: "Amazon Virtual Private Cloud (Amazon VPC) enables you to launch AWS resources into a virtual network that you've defined."
    },
    {
        id: 44,
        text: "Which AWS service provides a fully managed desktop-as-a-service (DaaS) solution?",
        options: ["Amazon AppStream 2.0", "Amazon WorkSpaces", "AWS Cloud9", "Amazon Connect"],
        correctAnswer: 1,
        explanation: "Amazon WorkSpaces is a fully managed, secure Desktop-as-a-Service (DaaS) solution."
    },
    {
        id: 45,
        text: "You need to protect your web application from SQL injection and cross-site scripting attacks. Which service should you use?",
        options: ["AWS Shield", "AWS WAF", "Amazon GuardDuty", "Security Groups"],
        correctAnswer: 1,
        explanation: "AWS WAF (Web Application Firewall) helps protect your web applications or APIs against common web exploits like SQL injection and XSS."
    },
    {
        id: 46,
        text: "Which storage class is best for long-term archiving where retrieval time of several hours is acceptable?",
        options: ["S3 Standard", "S3 Standard-IA", "S3 Glacier Deep Archive", "S3 Intelligent-Tiering"],
        correctAnswer: 2,
        explanation: "S3 Glacier Deep Archive provides the lowest cost storage class and is intended for long-term retention of data that is accessed once or twice in a year. Retrieval time is 12 hours."
    },
    {
        id: 47,
        text: "What is the primary benefit of using Edge Locations in AWS?",
        options: ["Compute power", "Lower latency for content delivery", "Data storage", "Database management"],
        correctAnswer: 1,
        explanation: "Edge Locations are used by CloudFront to cache content closer to users, reducing latency."
    },
    {
        id: 48,
        text: "Which service allows you to easily manage and patch your fleet of EC2 instances?",
        options: ["AWS Systems Manager", "AWS Config", "AWS CloudFormation", "AWS OpsWorks"],
        correctAnswer: 0,
        explanation: "AWS Systems Manager allows you to automate operational tasks, such as patching and configuring instances."
    },
    {
        id: 49,
        text: "You have a single EC2 instance and want to take a snapshot of its EBS volume while it is running. What is the consistency of the snapshot?",
        options: ["Application consistent", "Crash consistent", "File system consistent", "Not consistent"],
        correctAnswer: 1,
        explanation: "EBS snapshots taken while the instance is running are crash-consistent, meaning they capture the data as it was on the disk at that moment, similar to pulling the plug."
    },
    {
        id: 50,
        text: "Which AWS service sends notifications based on events?",
        options: ["Amazon SQS", "Amazon SNS", "AWS SES", "AWS Lambda"],
        correctAnswer: 1,
        explanation: "Amazon Simple Notification Service (SNS) is used to send notifications (SMS, Email, HTTP endpoints) based on events."
    },
    {
        id: 51,
        text: "Your application requires a database that supports ACID transactions and SQL queries. However, the workload is unpredictable. Which service fits best?",
        options: ["Amazon Aurora Serverless", "Amazon DynamoDB", "Amazon Redshift", "Amazon S3"],
        correctAnswer: 0,
        explanation: "Amazon Aurora Serverless provides a relational database (ACID, SQL) that auto-scales capacity based on application demand."
    },
    {
        id: 52,
        text: "Which AWS service is used to deploy and scale web applications and services developed with Java, .NET, PHP, Node.js, Python, Ruby, Go, and Docker?",
        options: ["AWS CloudFormation", "AWS Elastic Beanstalk", "AWS OpsWorks", "Amazon ECS"],
        correctAnswer: 1,
        explanation: "AWS Elastic Beanstalk is an easy-to-use service for deploying and scaling web applications and services."
    },
    {
        id: 53,
        text: "You need to grant an EC2 instance access to an S3 bucket. What is the most secure way to do this?",
        options: ["Store access keys in the code", "Store access keys in a config file", "Use an IAM Role assigned to the instance", "Make the S3 bucket public"],
        correctAnswer: 2,
        explanation: "Using an IAM Role allows the EC2 instance to assume permissions securely without storing long-term credentials on the instance."
    },
    {
        id: 54,
        text: "Which service offers a managed Hadoop framework?",
        options: ["Amazon EMR", "Amazon Redshift", "Amazon Athena", "AWS Glue"],
        correctAnswer: 0,
        explanation: "Amazon EMR (Elastic MapReduce) is the industry-leading cloud big data platform for processing vast amounts of data using open source tools such as Hadoop, Apache Spark, etc."
    },
    {
        id: 55,
        text: "Which option allows you to connect your on-premises data center to your VPC using a dedicated network connection?",
        options: ["VPN", "AWS Direct Connect", "Internet Gateway", "VPC Peering"],
        correctAnswer: 1,
        explanation: "AWS Direct Connect establishes a dedicated network connection from your premises to AWS."
    },
    {
        id: 56,
        text: "You need to encrypt data at rest on an EBS volume. How can you enable this?",
        options: ["Use OS-level encryption", "Enable encryption when creating the volume", "Encrypt the data before writing it", "All of the above"],
        correctAnswer: 3,
        explanation: "While enabling EBS encryption at creation is the AWS-managed way, executing encryption at OS or application level are also valid strategies (though enabling EBS encryption is simplest)."
    },
    {
        id: 57,
        text: "Which service creates a copy of your entire server including the OS, applications, and data?",
        options: ["EBS Snapshot", "AMI (Amazon Machine Image)", "Instance Store", "S3 Object"],
        correctAnswer: 1,
        explanation: "An AMI provides the information required to launch an instance, including the root volume and other block device mappings."
    },
    {
        id: 58,
        text: "Which load balancer is best suited for HTTP/HTTPS traffic and advanced routing?",
        options: ["Network Load Balancer", "Application Load Balancer", "Classic Load Balancer", "Gateway Load Balancer"],
        correctAnswer: 1,
        explanation: "Application Load Balancer (ALB) operates at Layer 7 and is best for HTTP/HTTPS traffic."
    },
    {
        id: 59,
        text: "Which AWS service is a fully managed extract, transform, and load (ETL) service?",
        options: ["AWS Data Pipeline", "AWS Glue", "Amazon EMR", "Amazon Kinesis"],
        correctAnswer: 1,
        explanation: "AWS Glue is a fully managed ETL service that makes it easy to separate, clean, and enrich data."
    },
    {
        id: 60,
        text: "What is the default limit for the number of S3 buckets per AWS account?",
        options: ["10", "100", "1000", "Unlimited"],
        correctAnswer: 1,
        explanation: "By default, you can create up to 100 buckets in each of your AWS accounts."
    },
    {
        id: 61,
        text: "Which AWS service provides threat detection by monitoring malicious activity and unauthorized behavior?",
        options: ["Amazon Macie", "Amazon GuardDuty", "AWS Shield", "AWS Inspector"],
        correctAnswer: 1,
        explanation: "Amazon GuardDuty is a threat detection service that continuously monitors for malicious activity and unauthorized behavior."
    },
    {
        id: 62,
        text: "You want to run a script once whenever an EC2 instance is launched. Where should you place this script?",
        options: ["EBS Volume", "User Data", "IAM Role", "Security Group"],
        correctAnswer: 1,
        explanation: "User Data allow you to run scripts when an instance launches."
    },
    {
        id: 63,
        text: "What is the main purpose of an Auto Scaling Group?",
        options: ["To backup data", "To ensure the correct number of instances are running", "To route traffic", "To store session state"],
        correctAnswer: 1,
        explanation: "Auto Scaling Groups help ensure that you have the correct number of Amazon EC2 instances available to handle the load."
    },
    {
        id: 64,
        text: "Which AWS service allows you to capture and process extensive streams of data records in real-time?",
        options: ["Amazon Kinesis Data Streams", "Amazon SQS", "Amazon SNS", "AWS Batch"],
        correctAnswer: 0,
        explanation: "Amazon Kinesis Data Streams is a scalable and durable real-time data streaming service."
    },
    {
        id: 65,
        text: "You need to store sensitive data in S3 and want AWS to manage the encryption keys. Which encryption option should you use?",
        options: ["SSE-S3", "SSE-C", "Client-Side Encryption", "SSL"],
        correctAnswer: 0,
        explanation: "SSE-S3 (Server-Side Encryption with Amazon S3-Managed Keys) lets AWS manage the data and master encryption keys."
    },
    {
        id: 66,
        text: "Which service can identify personally identifiable information (PII) in S3 buckets?",
        options: ["Amazon GuardDuty", "Amazon Macie", "AWS Inspector", "AWS Shield"],
        correctAnswer: 1,
        explanation: "Amazon Macie uses machine learning to automatically discover, classify, and protect sensitive data in AWS."
    },
    {
        id: 67,
        text: "Which type of Elastic Load Balancer operates at the connection level (Layer 4)?",
        options: ["Application Load Balancer", "Network Load Balancer", "Classic Load Balancer", "Gateway Load Balancer"],
        correctAnswer: 1,
        explanation: "Network Load Balancer operates at Layer 4 (Transport Layer) and is capable of handling millions of requests per second."
    },
    {
        id: 68,
        text: "You need to perform a one-time migration of a 500 TB database to AWS. Which family of Snow devices is appropriate?",
        options: ["Snowcone", "Snowball Edge", "Snowmobile", "Direct Connect"],
        correctAnswer: 2,
        explanation: "AWS Snowmobile is an exabyte-scale data transfer service used to move extremely large amounts of data (up to 100PB per snowmobile) to AWS."
    },
    {
        id: 69,
        text: "Which service is best for querying data directly in S3 using SQL?",
        options: ["Amazon Redshift", "Amazon Athena", "Amazon EMR", "Amazon QuickSight"],
        correctAnswer: 1,
        explanation: "Amazon Athena is an interactive query service that makes it easy to analyze data in Amazon S3 using standard SQL."
    },
    {
        id: 70,
        text: "Which AWS service is used to create and manage API endpoints?",
        options: ["AWS API Gateway", "AWS Lambda", "Amazon Route 53", "Elastic Load Balancing"],
        correctAnswer: 0,
        explanation: "Amazon API Gateway is a fully managed service that makes it easy for developers to create, publish, maintain, monitor, and secure APIs."
    },
    {
        id: 71,
        text: "You need a high-performance file system for Lustre. Which service should you use?",
        options: ["Amazon EFS", "Amazon FSx for Lustre", "Amazon FSx for Windows File Server", "Amazon S3"],
        correctAnswer: 1,
        explanation: "Amazon FSx for Lustre provides a high-performance file system optimized for fast processing of workloads like machine learning and high performance computing (HPC)."
    },
    {
        id: 72,
        text: "Which AWS service is a fully managed NoSQL database service?",
        options: ["Amazon RDS", "Amazon DynamoDB", "Amazon Redshift", "Amazon Aurora"],
        correctAnswer: 1,
        explanation: "Amazon DynamoDB is a fully managed, serverless, key-value NoSQL database."
    },
    {
        id: 73,
        text: "What is the scope of a VPC?",
        options: ["Global", "Region", "Availability Zone", "Data Center"],
        correctAnswer: 1,
        explanation: "A VPC is a virtual network dedicated to your AWS account. It is logically isolated from other virtual networks and spans an entire AWS Region."
    },
    {
        id: 74,
        text: "What is the scope of a Subnet?",
        options: ["Global", "Region", "Availability Zone", "Data Center"],
        correctAnswer: 2,
        explanation: "A subnet maps to a single Availability Zone."
    },
    {
        id: 75,
        text: "Which service allows you to run Kubernetes on AWS without managing control plane servers?",
        options: ["Amazon ECS", "Amazon EKS", "AWS Fargate", "EC2"],
        correctAnswer: 1,
        explanation: "Amazon EKS (Elastic Kubernetes Service) is a managed service that makes it easy to run Kubernetes on AWS without installing and operating your own Kubernetes control plane."
    },
    {
        id: 76,
        text: "You want to automate the assessment of your applications for security vulnerabilities. Which service should you use?",
        options: ["AWS Trusted Advisor", "Amazon Inspector", "AWS Shield", "AWS WAF"],
        correctAnswer: 1,
        explanation: "Amazon Inspector verifies that your EC2 instances and applications are free from common security vulnerabilities and exposures."
    },
    {
        id: 77,
        text: "Which service provides on-demand access to AWS compliance reports?",
        options: ["AWS Artifact", "AWS Config", "AWS CloudTrail", "AWS IAM"],
        correctAnswer: 0,
        explanation: "AWS Artifact is your go-to, central resource for compliance-related information that matters to you."
    },
    {
        id: 78,
        text: "You have a fleet of Spot Instances that process critical data. How should you handle Spot interruptions?",
        options: ["Use termination protection", "Use a Spot Fleet with diversification", "Checkpoint the work frequently to S3/DynamoDB", "Do not use Spot Instances"],
        correctAnswer: 2,
        explanation: "Since Spot Instances can be interrupted with a 2-minute warning, applications should be fault-tolerant and save state externally (checkpointing)."
    },
    {
        id: 79,
        text: "Which AWS service is suitable for managing user identities and authentication for mobile and web apps?",
        options: ["AWS IAM", "Amazon Cognito", "AWS Directory Service", "AWS SSO"],
        correctAnswer: 1,
        explanation: "Amazon Cognito handles user authentication and authorization for web and mobile apps, supporting sign-up, sign-in, and access control."
    },
    {
        id: 80,
        text: "What is the minimum number of Availability Zones you should use for high availability?",
        options: ["1", "2", "3", "4"],
        correctAnswer: 1,
        explanation: "For High Availability (HA), you generally need at least 2 Availability Zones so that if one fails, the other can take over."
    },
    {
        id: 81,
        text: "Which AWS service provides business intelligence and visualization?",
        options: ["Amazon Athena", "Amazon QuickSight", "Amazon Redshift", "Amazon Glue"],
        correctAnswer: 1,
        explanation: "Amazon QuickSight is a scalable, serverless, embeddable, machine learning-powered business intelligence (BI) service built for the cloud."
    },
    {
        id: 82,
        text: "A company needs to store data with high durability (11 9s). Which service guarantees this?",
        options: ["Amazon EBS", "Amazon S3", "Amazon EFS", "Instance Store"],
        correctAnswer: 1,
        explanation: "Amazon S3 is designed for 99.999999999% (11 9s) of durability."
    },
    {
        id: 83,
        text: "Which component is required to connect a VPC to another VPC in a different region?",
        options: ["VPC Peering", "Transit Gateway", "VPN", "Direct Connect"],
        correctAnswer: 0,
        explanation: "Inter-Region VPC Peering allows you to connect VPCs across different regions."
    },
    {
        id: 84,
        text: "You need to run a legacy application that requires multicast. Which AWS networking component supports this?",
        options: ["VPC", "Transit Gateway", "Direct Connect", "VPN"],
        correctAnswer: 1,
        explanation: "AWS Transit Gateway supports IP multicast."
    },
    {
        id: 85,
        text: "Which IAM entity is best suited for an application running on EC2 to access DynamoDB?",
        options: ["IAM User", "IAM Group", "IAM Role", "IAM Policy"],
        correctAnswer: 2,
        explanation: "IAM Roles are used for AWS resources (like EC2) to access other services securely."
    },
    {
        id: 86,
        text: "What is the primary difference between security groups and NACLs?",
        options: ["Security groups are stateless; NACLs are stateful", "Security groups are stateful; NACLs are stateless", "Security groups operate at subnet; NACLs operate at instance", "No difference"],
        correctAnswer: 1,
        explanation: "Security Groups are stateful (return traffic allowed automatically), while Network ACLs are stateless (return traffic must be explicitly allowed)."
    },
    {
        id: 87,
        text: "Which service is best for streaming data to S3, Redshift, or Elasticsearch?",
        options: ["Kinesis Data Streams", "Kinesis Data Firehose", "Kinesis Video Streams", "SQS"],
        correctAnswer: 1,
        explanation: "Amazon Kinesis Data Firehose is the easiest way to reliably load streaming data into data lakes, data stores, and analytics services."
    },
    {
        id: 88,
        text: "You want a dedicated physical server for your EC2 instances due to compliance. What option should you choose?",
        options: ["On-Demand", "Reserved Instance", "Dedicated Host", "Spot Instance"],
        correctAnswer: 2,
        explanation: "Dedicated Hosts allow you to use your eligible software licenses (like Windows Server, SQL Server) on EC2, and gives you a physical server dedicated for your use."
    },
    {
        id: 89,
        text: "Which database would you use for a leaderboard Application that requires microsecond latency?",
        options: ["DynamoDB", "ElastiCache for Redis", "RDS", "Redshift"],
        correctAnswer: 1,
        explanation: "Amazon ElastiCache for Redis is an in-memory data store that provides sub-millisecond latency, perfect for leaderboards."
    },
    {
        id: 90,
        text: "How can you speed up the upload of large files to S3 from across the globe?",
        options: ["S3 Transfer Acceleration", "Multipart Upload", "CloudFront", "Direct Connect"],
        correctAnswer: 0,
        explanation: "S3 Transfer Acceleration enables fast, easy, and secure transfers of files over long distances between your client and an S3 bucket."
    },
    {
        id: 91,
        text: "Which service allows you to centrally manage firewall rules across your accounts?",
        options: ["AWS WAF", "AWS Shield", "AWS Firewall Manager", "Security Hub"],
        correctAnswer: 2,
        explanation: "AWS Firewall Manager is a security management service which allows you to centrally configure and manage firewall rules across your accounts and applications in AWS Organizations."
    },
    {
        id: 92,
        text: "You need to execute a Lambda function every day at 8 AM. How can you trigger it?",
        options: ["S3 Event", "SNS Notification", "EventBridge (CloudWatch Events) Rule", "SQS Message"],
        correctAnswer: 2,
        explanation: "Amazon EventBridge (formerly CloudWatch Events) can be used to set up a schedule (cron expression) to trigger Lambda functions."
    },
    {
        id: 93,
        text: "Which AWS service is effectively a hosted GitHub?",
        options: ["AWS CodeBuild", "AWS CodeCommit", "AWS CodeDeploy", "AWS CodePipeline"],
        correctAnswer: 1,
        explanation: "AWS CodeCommit is a fully managed source control service that hosts secure Git-based repositories."
    },
    {
        id: 94,
        text: "You need to test your application on real mobile devices. Which service should you use?",
        options: ["AWS Device Farm", "Amazon Pinpoint", "AWS Mobile Hub", "Amazon Connect"],
        correctAnswer: 0,
        explanation: "AWS Device Farm is an app testing service that lets you test and interact with your Android, iOS, and web apps on many real, physical phones and tablets."
    },
    {
        id: 95,
        text: "Which storage type is ephemeral (temporary)?",
        options: ["EBS", "EFS", "Instance Store", "S3"],
        correctAnswer: 2,
        explanation: "Instance Store (ephemeral storage) is temporary block-level storage for your instance. Data is lost if the instance stops or terminates."
    },
    {
        id: 96,
        text: "Which of these is NOT a pillar of the AWS Well-Architected Framework?",
        options: ["Operational Excellence", "Security", "Reliability", "Cost Maximization"],
        correctAnswer: 3,
        explanation: "Cost Optimization is a pillar, not Cost Maximization."
    },
    {
        id: 97,
        text: "You need to share an encrypted EBS snapshot with another AWS account. What must you do?",
        options: ["Make the snapshot public", "Decrypt it first", "Share the custom KMS key used to encrypt it", "Copy it to S3"],
        correctAnswer: 2,
        explanation: "To share an encrypted snapshot, you must also share the customer managed CMK key used to encrypt the snapshot."
    },
    {
        id: 98,
        text: "Which AWS service provides a comprehensive view of your high-priority security alerts and compliance status?",
        options: ["AWS Security Hub", "Amazon GuardDuty", "AWS Inspector", "AWS Macie"],
        correctAnswer: 0,
        explanation: "AWS Security Hub gives you a comprehensive view of your security alerts and security posture across your AWS accounts."
    },
    {
        id: 99,
        text: "You want to run a complex workflow that involves multiple Lambda functions and wait steps. Which service?",
        options: ["AWS Step Functions", "AWS Lambda", "Amazon SWF", "AWS Batch"],
        correctAnswer: 0,
        explanation: "AWS Step Functions is a low-code, visual workflow service that developers use to build distributed applications and orchestrate microservices."
    },
    {
        id: 100,
        text: "What is the best way to give a third party access to your AWS account resources?",
        options: ["Share your root credential", "Create an IAM User for them", "Create a Cross-Account IAM Role for them to assume", "Give them access keys"],
        correctAnswer: 2,
        explanation: "Creating a cross-account IAM role is the secure way to grant third-party access without sharing long-term credentials."
    },
    {
        id: 101,
        text: "Which database engine is NOT supported by RDS?",
        options: ["MySQL", "PostgreSQL", "MariaDB", "MongoDB"],
        correctAnswer: 3,
        explanation: "MongoDB is not supported by RDS. Amazon DocumentDB is the AWS MongoDB-compatible service."
    },
    {
        id: 102,
        text: "What is the retention period for SQS messages?",
        options: ["Min 1 minute, Max 14 days", "Min 1 minute, Max 7 days", "Min 1 minute, Max 1 hour", "Min 1 day, Max 30 days"],
        correctAnswer: 0,
        explanation: "SQS message retention period is configurable from 1 minute to 14 days. Default is 4 days."
    },
    {
        id: 103,
        text: "Which service allows you to provision a pre-configured server with a few clicks? (Like WordPress)",
        options: ["Amazon Lightsail", "Amazon EC2", "AWS Elastic Beanstalk", "AWS CloudFormation"],
        correctAnswer: 0,
        explanation: "Amazon Lightsail is an easy-to-use cloud platform that offers everything needed to build an application or website, plus a cost-effective, monthly plan."
    },
    {
        id: 104,
        text: "You need to restrict access to an S3 bucket to only users connecting from a specific VPC Endpoint. What should you use?",
        options: ["Bucket Policy", "IAM Policy", "ACL", "Security Group"],
        correctAnswer: 0,
        explanation: "A Bucket Policy can be used to restrict access to the bucket based on the source VPC Endpoint (aws:sourceVpce condition)."
    },
    {
        id: 105,
        text: "Which AWS service manages SSL/TLS certificates?",
        options: ["AWS Certificate Manager (ACM)", "AWS IAM", "AWS KMS", "Route 53"],
        correctAnswer: 0,
        explanation: "AWS Certificate Manager is a service that lets you easily provision, manage, and deploy public and private SSL/TLS certificates."
    },
    {
        id: 106,
        text: "You need to process a large number of batch jobs efficiently. Which service?",
        options: ["AWS Batch", "AWS Lambda", "Amazon EC2", "AWS Step Functions"],
        correctAnswer: 0,
        explanation: "AWS Batch enables developers, scientists, and engineers to easily and efficiently run hundreds of thousands of batch computing jobs on AWS."
    },
    {
        id: 107,
        text: "What happens to the data on an Instance Store volume when the EC2 instance is stopped?",
        options: ["It is preserved", "It is deleted", "It is backed up to S3", "It is encrypted"],
        correctAnswer: 1,
        explanation: "Data on Instance Store volumes persists only during the life of the instance. If the instance is stopped or terminated, the data is lost."
    },
    {
        id: 108,
        text: "Which service can help you optimize your costs by identifying underutilized EC2 instances?",
        options: ["AWS Cost Explorer", "AWS Trusted Advisor", "AWS Budgets", "Compute Optimizer"],
        correctAnswer: 3,
        explanation: "AWS Compute Optimizer recommends optimal AWS resources for your workloads to reduce costs and improve performance."
    },
    {
        id: 109,
        text: "Which AWS service allows you to send application logs to a central location for analysis?",
        options: ["Amazon CloudWatch Logs", "AWS CloudTrail", "Amazon S3", "AWS Config"],
        correctAnswer: 0,
        explanation: "Amazon CloudWatch Logs is used to monitor, store, and access your log files from Amazon EC2 instances, AWS CloudTrail, Route 53, and other sources."
    },
    {
        id: 110,
        text: "You want to connect multiple VPCs and on-premises networks to a single gateway. What should you use?",
        options: ["Transit Gateway", "VPC Peering", "VPN Gateway", "Direct Connect Gateway"],
        correctAnswer: 0,
        explanation: "AWS Transit Gateway connects VPCs and on-premises networks through a central hub."
    },
    {
        id: 111,
        text: "Which type of instance allows you to bid on unused EC2 capacity?",
        options: ["Spot Instances", "On-Demand Instances", "Reserved Instances", "Dedicated Instances"],
        correctAnswer: 0,
        explanation: "Spot Instances allow you to request unused EC2 instances at steep discounts."
    },
    {
        id: 112,
        text: "Which AWS service provides a developer-centric workflow for building, testing, and deploying applications?",
        options: ["AWS CodeStar", "AWS Cloud9", "AWS X-Ray", "AWS OpsWorks"],
        correctAnswer: 0,
        explanation: "AWS CodeStar enables you to quickly develop, build, and deploy applications on AWS."
    },
    {
        id: 113,
        text: "Which service offers protection against SQL injection?",
        options: ["AWS WAF", "Security Groups", "NACL", "AWS Shield"],
        correctAnswer: 0,
        explanation: "AWS WAF lets you monitor the HTTP and HTTPS requests that are forwarded to an Amazon CloudFront or an Application Load Balancer, protecting against SQL injection."
    },
    {
        id: 114,
        text: "How many Elastic IPs can you have per region by default?",
        options: ["1", "5", "10", "20"],
        correctAnswer: 1,
        explanation: "By default, all AWS accounts are limited to 5 Elastic IP addresses per Region."
    },
    {
        id: 115,
        text: "Which disk type is best for high-performance databases needing high IOPS?",
        options: ["Provisioned IOPS SSD (io1/io2)", "General Purpose SSD (gp2/gp3)", "Throughput Optimized HDD (st1)", "Cold HDD (sc1)"],
        correctAnswer: 0,
        explanation: "Provisioned IOPS SSD is designed to meet the needs of I/O-intensive workloads, particularly database workloads."
    },
    {
        id: 116,
        text: "You want to improve the read performance of your DynamoDB table. What can you use?",
        options: ["DAX (DynamoDB Accelerator)", "ElastiCache", "Read Replicas", "Global Tables"],
        correctAnswer: 0,
        explanation: "DAX is a fully managed, highly available, in-memory cache for DynamoDB that delivers up to a 10x performance improvement."
    },
    {
        id: 117,
        text: "Which feature allows you to control which AWS services can be accessed within a VPC endpoint?",
        options: ["VPC Endpoint Policies", "Security Groups", "NACLs", "IAM Policies"],
        correctAnswer: 0,
        explanation: "A VPC Endpoint Policy is an IAM resource policy that you attach to an endpoint when you create or modify it."
    },
    {
        id: 118,
        text: "You have data that needs to be accessed frequently for a month, then rarely afterwards. You want to automate the cost savings. Which S3 class?",
        options: ["S3 Standard", "S3 Intelligent-Tiering", "S3 One Zone-IA", "S3 Standard-IA"],
        correctAnswer: 1,
        explanation: "S3 Intelligent-Tiering automatically moves data between two access tiers (frequent and infrequent) when access patterns change."
    },
    {
        id: 119,
        text: "What is the maximum retention period for a CloudWatch Logs group?",
        options: ["1 year", "10 years", "Indefinitely (Never Expire)", "90 days"],
        correctAnswer: 2,
        explanation: "You can set the retention for CloudWatch Logs to Never Expire."
    },
    {
        id: 120,
        text: "Which service allows you to deploy infrastructure as code using familiar programming languages like Python or TypeScript?",
        options: ["AWS CDK (Cloud Development Kit)", "CloudFormation", "Elastic Beanstalk", "OpsWorks"],
        correctAnswer: 0,
        explanation: "The AWS Cloud Development Kit (AWS CDK) is an open source software development framework to define your cloud application resources using familiar programming languages."
    },
    {
        id: 121,
        text: "Which AWS service is used to decrypt the password of the Windows Administrator account?",
        options: ["AWS KMS", "EC2 Key Pairs", "IAM", "Secrets Manager"],
        correctAnswer: 1,
        explanation: "You use the private key of your Key Pair to decrypt the Windows Administrator password."
    },
    {
        id: 122,
        text: "You need to store user session data. The data must be lost if the server stops. What is the cheapest option?",
        options: ["Instance Store", "EBS", "S3", "EFS"],
        correctAnswer: 0,
        explanation: "Instance Store comes free with the instance (if the instance type has it) and is ephemeral."
    },
    {
        id: 123,
        text: "Which Route 53 record type maps a domain name to another domain name?",
        options: ["A", "CNAME", "PTR", "MX"],
        correctAnswer: 1,
        explanation: "A CNAME record maps a name to another name."
    },
    {
        id: 124,
        text: "Which AWS service is a message broker that supports standard protocols like MQTT?",
        options: ["Amazon MQ", "Amazon SQS", "Amazon SNS", "Kinesis"],
        correctAnswer: 0,
        explanation: "Amazon MQ is a managed message broker service for Apache ActiveMQ and RabbitMQ."
    },
    {
        id: 125,
        text: "You want to download the entire AWS infrastructure compliance report. Where do you go?",
        options: ["AWS Artifact", "AWS Config", "Trust Center", "IAM"],
        correctAnswer: 0,
        explanation: "AWS Artifact provides on-demand access to AWS' security and compliance reports."
    },
    {
        id: 126,
        text: "Which service allows you to investigate potential security issues using SQL queries?",
        options: ["Amazon Detective", "Amazon Athena", "Amazon GuardDuty", "AWS Security Hub"],
        correctAnswer: 0,
        explanation: "Amazon Detective automatically collects log data and uses machine learning, statistical analysis, and graph theory to visualize and analyze security data."
    },
    {
        id: 127,
        text: "What is the primary use of an Egress-Only Internet Gateway?",
        options: ["Allowing IPv6 instances to access the internet but preventing inbound access", "Allowing IPv4 outbound only", "Filtering outbound traffic", "NAT for IPv4"],
        correctAnswer: 0,
        explanation: "Egress-Only Internet Gateway is for VPCs with IPv6 to allow outbound communication to the internet while preventing inbound."
    },
    {
        id: 128,
        text: "Which AWS service helps you migrate your applications to the cloud by replicating servers?",
        options: ["AWS Application Migration Service (MGN)", "Database Migration Service", "Snowball", "DataSync"],
        correctAnswer: 0,
        explanation: "AWS Application Migration Service (MGN) (formerly CloudEndure) creates replicas of your servers in AWS."
    },
    {
        id: 129,
        text: "You want your application to respond to events from various AWS services. Which service is the event bus?",
        options: ["Amazon EventBridge", "SNS", "SQS", "Lambda"],
        correctAnswer: 0,
        explanation: "Amazon EventBridge is a serverless event bus that connects applications together using data from your own applications, SaaS applications, and AWS services."
    },
    {
        id: 130,
        text: "Which service is a fully managed Redis or Memcached service?",
        options: ["Amazon ElastiCache", "DynamoDB", "DAX", "Neptune"],
        correctAnswer: 0,
        explanation: "Amazon ElastiCache allows you to set up, run, and scale popular open-source compatible in-memory data stores (Redis or Memcached)."
    },
    {
        id: 131,
        text: "Which AWS service allows you to create and manage virtual desktops?",
        options: ["Amazon WorkSpaces", "Amazon AppStream 2.0", "Connect", "Chime"],
        correctAnswer: 0,
        explanation: "Amazon WorkSpaces is a Daas (Desktop as a Service)."
    },
    {
        id: 132,
        text: "You have a regulatory requirement to store data in a specific country. What should you choose?",
        options: ["Availability Zone", "Region", "Edge Location", "Placement Group"],
        correctAnswer: 1,
        explanation: "Data stored in an AWS Region stays in that region (unless you explicitly replicate it)."
    },
    {
        id: 133,
        text: "Which service can be used to convert video files into different formats?",
        options: ["AWS Elemental MediaConvert", "Elastic Transcoder", "Kinesis Video Streams", "MediaLive"],
        correctAnswer: 0,
        explanation: "AWS Elemental MediaConvert is a file-based video transcoding service."
    },
    {
        id: 134,
        text: "Which service provides a user directory that can scale to millions of users?",
        options: ["Amazon Cognito User Pools", "IAM", "Directory Service", "SSO"],
        correctAnswer: 0,
        explanation: "Cognito User Pools is a user directory for web and mobile apps that scales to millions of users."
    },
    {
        id: 135,
        text: "What is the maximum size of a single object in S3?",
        options: ["5 TB", "1 TB", "5 GB", "100 MB"],
        correctAnswer: 0,
        explanation: "The maximum size of a single object in S3 is 5 TB."
    },
    {
        id: 136,
        text: "Which service would you use to sync data between on-premises storage and S3?",
        options: ["AWS DataSync", "Storage Gateway", "Snowball", "Transfer Family"],
        correctAnswer: 0,
        explanation: "AWS DataSync makes it simple and fast to move large amounts of data online between on-premises storage and Amazon S3, EFS, or FSx."
    },
    {
        id: 137,
        text: "Which encryption type encrypts data on the client side before sending to S3?",
        options: ["Client-Side Encryption", "SSE-S3", "SSE-KMS", "SSE-C"],
        correctAnswer: 0,
        explanation: "Client-Side Encryption involves encrypting data before it is sent to AWS."
    },
    {
        id: 138,
        text: "You want a file system that is compatible with Windows (SMB).",
        options: ["Amazon FSx for Windows File Server", "EFS", "S3", "EBS"],
        correctAnswer: 0,
        explanation: "Amazon FSx for Windows File Server provides fully managed, highly reliable, and scalable file storage that is accessible over the industry-standard Server Message Block (SMB) protocol."
    },
    {
        id: 139,
        text: "Which AWS service allows you to distribute traffic across targets within a single or multiple Availability Zones?",
        options: ["Elastic Load Balancing", "Auto Scaling", "Route 53", "CloudFront"],
        correctAnswer: 0,
        explanation: "Elastic Load Balancing automatically distributes incoming application traffic across multiple targets."
    },
    {
        id: 140,
        text: "What is the primary benefit of using an IAM Group?",
        options: ["It lets you attach policies to a collection of users", "It increases performance", "It groups EC2 instances", "It is required for every user"],
        correctAnswer: 0,
        explanation: "IAM Groups let you specify permissions for a collection of users, which makes it easier to manage permissions."
    },
    {
        id: 141,
        text: "Which service helps you visualize, understand, and manage your AWS costs and usage over time?",
        options: ["AWS Cost Explorer", "AWS Budgets", "Cost and Usage Report", "Pricing Calculator"],
        correctAnswer: 0,
        explanation: "AWS Cost Explorer has an easy-to-use interface that lets you visualize, understand, and manage your AWS costs and usage over time."
    },
    {
        id: 142,
        text: "Which service allows you to define a set of steps to be performed on your data (ETL)?",
        options: ["AWS Glue", "EMR", "Athena", "Redshift"],
        correctAnswer: 0,
        explanation: "AWS Glue is a serverless data integration service that makes it easy to discover, prepare, and combine data for analytics, machine learning, and application development."
    },
    {
        id: 143,
        text: "You need to store configuration files for an application. Changes should be tracked. Where should you store them?",
        options: ["AWS CodeCommit", "S3", "EBS", "Parameter Store"],
        correctAnswer: 0,
        explanation: "AWS CodeCommit is a version control system suitable for tracking changes in code and configuration files."
    },
    {
        id: 144,
        text: "Which service allows local caching of frequently used files on-premises while storing the master copy in S3?",
        options: ["AWS Storage Gateway - File Gateway", "DataSync", "Snowball", "Direct Connect"],
        correctAnswer: 0,
        explanation: "File Gateway supports a local cache for low-latency access to the most recently used data."
    },
    {
        id: 145,
        text: "What does the 'Principle of Least Privilege' mean?",
        options: ["Granting only the permissions required to perform a task", "Giving all permissions to admins", "Using root account for everything", "Removing all permissions"],
        correctAnswer: 0,
        explanation: "Least Privilege is a security best practice of granting only the permissions required to perform a task."
    },
    {
        id: 146,
        text: "Which service offers protection against common web exploits and bots?",
        options: ["AWS WAF", "Shield", "Inspector", "GuardDuty"],
        correctAnswer: 0,
        explanation: "AWS WAF gives you control over how traffic reaches your applications."
    },
    {
        id: 147,
        text: "You want to run a web application for a short marketing campaign (2 days). Which instance pricing is best?",
        options: ["On-Demand", "Reserved", "Spot", "Dedicated Host"],
        correctAnswer: 0,
        explanation: "On-Demand is best for short-term, irregular workloads without interruptibility concerns."
    },
    {
        id: 148,
        text: "Which AWS service is used to create a private network connection from your premises to AWS?",
        options: ["AWS Direct Connect", "VPN", "Internet Gateway", "Transit Gateway"],
        correctAnswer: 0,
        explanation: "AWS Direct Connect links your internal network to an AWS Direct Connect location over a standard Ethernet fiber-optic cable."
    },
    {
        id: 149,
        text: "Which AWS service helps you find and subscribe to third-party software?",
        options: ["AWS Marketplace", "AWS Service Catalog", "AWS Systems Manager", "Amazon Inspector"],
        correctAnswer: 0,
        explanation: "AWS Marketplace is a digital catalog with thousands of software listings from independent software vendors."
    },
    {
        id: 150,
        text: "You have an RDS database. How can you scale read performance?",
        options: ["Create Read Replicas", "Increase instance size", "Use Multi-AZ", "Use Provisioned IOPS"],
        correctAnswer: 0,
        explanation: "Read Replicas allow you to elasticly scale out beyond the capacity constraints of a single DB instance for read-heavy database workloads."
    }
];
