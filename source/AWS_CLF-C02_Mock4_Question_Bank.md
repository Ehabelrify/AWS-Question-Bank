# AWS Cloud Practitioner (CLF-C02) — Mock 4 Question Bank

> All questions from Mock 4, organized by exam domain with answers, explanations, and keyword tricks.

---

## 🔑 MOCK 4 KEYWORD ADDITIONS

| Keyword / Phrase | Always Think |
|---|---|
| **Hybrid storage + on-premises + seamlessly use AWS Cloud storage** | AWS Storage Gateway |
| **Virtual firewall + instance level** | Security Groups |
| **Multiple VPCs + different Regions + on-premises + efficient** | AWS Transit Gateway |
| **Architectural and operational reviews + Senior Cloud Support Engineers** | Enterprise Support |
| **Restrict services + API actions + member accounts** | AWS Organizations (SCPs) |
| **Lower resiliency + single AZ + rapid access + duplicate data** | S3 One Zone-IA |
| **Compare on-premises vs AWS costs + before migration** | AWS Pricing Calculator |
| **No need to estimate/guess future capacity** | Elasticity |
| **Free S3 transfers: inbound from internet + to EC2 same Region** | S3 pricing — free |
| **Centrally manage AWS + on-premises + inventory + commands + patch** | AWS Systems Manager |
| **Monitor AWS service limits** | AWS Trusted Advisor |
| **Static website + least effort + no servers** | Amazon S3 |
| **Automate + manage + secure + multi-account + guardrails** | AWS Control Tower |
| **Scale connectivity + thousands of VPCs** | AWS Transit Gateway |
| **DDoS + AWS expert assistance + Shield Response Team** | AWS Shield Advanced |
| **Storage device decommissioning** | AWS responsibility |
| **Data in transit security + data integrity** | Customer responsibility |
| **Can be interrupted + infrequent + optimize cost** | Spot Instances |
| **EC2 accessing AWS services + no long-term credentials** | IAM Role |
| **Developer Support plan + need help** | AWS Support case |
| **VPN connection to VPC** | Virtual Private Gateway |
| **Load balance traffic** | Elastic Load Balancer |
| **RDS endpoint stays same + AZ failure + automatic failover** | RDS Multi-AZ |
| **Distribute traffic across EC2 instances** | Elastic Load Balancing |
| **Trusted Advisor categories** | C-P-S-F-S (Cost, Performance, Security, Fault Tolerance, Service Quotas) |
| **Root user only tasks** | Close account, change support plan, enable MFA delete |
| **Built-in redundancy + continue despite component failure** | Fault tolerance |
| **Copy S3 data between accounts + retain metadata** | S3 Replication |
| **Application deployment process + CI/CD** | AWS CodePipeline |
| **Reduce EC2 costs** | Spot (flexible) + Reserved (sustained) |
| **Cross-region application traffic** | Amazon Route 53 |
| **Track unauthorized API calls** | AWS CloudTrail |
| **Audit resource configurations + non-compliant + notify changes** | AWS Config |
| **Increase availability + EC2** | Multiple AZs in same Region |
| **S3 backup to another Region** | S3 Cross-Region Replication (CRR) |
| **HA workload + regional disaster recovery** | Multiple AZs (HA) + different Region (DR) |
| **Managed PostgreSQL + OLTP** | Amazon RDS |
| **OLTP vs OLAP** | RDS/Aurora vs Redshift/Athena |
| **Bootstrap script + launch EC2** | EC2 user data |
| **Container service + serverless + no server management** | AWS Fargate |
| **Read Replicas vs Multi-AZ RDS** | Read Replicas = read perf + DR; Multi-AZ = HA + failover |
| **Move on-premises to AWS (financial)** | CapEx → OpEx |
| **Highly available architecture pattern** | Loosely coupled components |
| **Global Accelerator + static IPs + non-HTTP** | AWS Global Accelerator |
| **IAM + different regions + global** | IAM is already global, nothing to do |
| **User sign-up + sign-in + web/mobile apps** | Amazon Cognito |
| **Deploy and scale web apps + PaaS** | AWS Elastic Beanstalk |
| **Build + train + deploy custom ML models** | Amazon SageMaker |
| **Audit requests to S3 bucket** | S3 Access Logs |
| **S3 bucket policy element: WHO gets access** | Principal |
| **Components of Site-to-Site VPN** | Virtual Private Gateway + Customer Gateway |
| **Short-term + spiky + unpredictable + cannot be interrupted** | On-Demand Instances |
| **Pilot + trial + one month + customer-facing** | On-Demand Instances |
| **Hypervisor updates** | AWS responsibility |
| **Persistent storage + file system + EC2** | Amazon EBS |
| **Unlink member account from Organizations** | Member account must meet standalone requirements |
| **AWS Security announcements** | AWS Security Bulletins |
| **SOC 2 report + auditors** | AWS Artifact |

---

## DOMAIN 1 — Cloud Concepts (24%)

---

### Q1
**A company wants to use the latest technologies and wants to minimize its capital investment. Which AWS Cloud benefit does this describe?**

*(See Mock 3 Q1 — repeated concept)*

**✅ Answer: Trade of infrastructure expenses (CapEx) for operating expenses (OpEx)**

---

### Q2
**Which AWS Cloud benefit eliminates the need for users to try estimating future infrastructure usage?**

- A. Easy and fast deployment of applications in multiple Regions
- B. Security of the AWS Cloud
- C. Elasticity of the AWS Cloud
- D. Lower variable costs due to massive economies of scale

**✅ Answer: C. Elasticity of the AWS Cloud**

**Explanation:** Elasticity means you scale up or down automatically based on actual demand — no need to guess or pre-provision capacity. This maps directly to the cloud advantage: "Stop guessing capacity."

**🔑 Elasticity defined across all 4 mocks:**
- "Scale up/down with minutes of notice" → Elasticity
- "Acquire/release resources as needed" → Elasticity
- "No need to estimate future infrastructure usage" → Elasticity
- "Scale up and down to meet variable demand" → Elasticity

---

### Q3
**What AWS benefit refers to a customer's ability to deploy applications that scale up and down to meet variable demand?**

- A. Elasticity
- B. Agility
- C. Security
- D. Scalability

**✅ Answer: A. Elasticity**

**Explanation:** Elasticity = scale UP and DOWN dynamically based on demand. Scalability = ability to handle increasing load (growth-focused, not necessarily bidirectional).

**🔑 Elasticity vs Scalability:**
- **Elasticity** → scale UP and DOWN (pay only for what you use)
- **Scalability** → handle increasing load (growth-focused)

---

### Q4
**Which of the following is correct regarding the AWS RDS service?**

- A. You can use both Read Replicas and Multi-AZ for improved read performance
- B. You can use Read Replicas for improved read performance and Multi-AZ for Disaster Recovery
- C. You can use Read Replicas for Disaster Recovery and Multi-AZ for improved read performance
- D. You can use Read Replicas for both improved read performance as well as Disaster Recovery

**✅ Answer: D. You can use Read Replicas for both improved read performance as well as Disaster Recovery**

**Explanation:** Read Replicas primarily improve read performance but CAN be promoted to standalone DB instances for DR. Multi-AZ is for high availability and automatic failover — the standby CANNOT serve read traffic.

**🔑 RDS cheat sheet:**
| Feature | Primary Use | Secondary Use |
|---|---|---|
| **Read Replicas** | Improved read performance | Can be promoted for DR |
| **Multi-AZ** | High availability + automatic failover | NOT for read performance |

---

### Q5
**A company will be moving from an on-premises data center to the AWS Cloud. What would be one financial difference after the move?**

- A. Moving from variable operational expense (opex) to upfront capital expense (capex)
- B. Moving from upfront capital expense (capex) to variable capital expense (capex)
- C. Moving from upfront capital expense (capex) to variable operational expense (opex)
- D. Elimination of upfront capital expense (capex) and elimination of variable operational expense (opex)

**✅ Answer: C. Moving from upfront capital expense (capex) to variable operational expense (opex)**

**Explanation:** On-premises = large upfront CapEx (hardware, data center). AWS = variable OpEx (pay per use). This is one of the 6 fundamental cloud advantages.

**🔑 Keyword trick:** "Move from on-premises to AWS" → **CapEx → OpEx** every time

---

### Q6
**How is Amazon EC2 different from traditional hosting systems?**

- A. With Amazon EC2, developers can launch and terminate the instances anytime they need to
- B. Amazon EC2 caters more towards groups of users with similar system requirements so server resources are shared and costs reduced
- C. Amazon EC2 can scale with changing computing requirements
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** On-demand provisioning and elasticity are key EC2 differentiators. Option B describes shared hosting, which is NOT EC2's model — EC2 instances are dedicated to specific customers via virtualization.

**🔑 EC2 vs traditional hosting:**
- On-demand provisioning (minutes vs weeks)
- Pay-as-you-go (no long-term contracts)
- Elasticity (scale up/down)
- Global deployment
- No hardware management

---

### Q7
**Which is a recommended pattern for designing a highly available architecture on AWS?**

- A. Use tightly coupled components
- B. Use loosely coupled components
- C. Use infrequently coupled components
- D. Use frequently coupled components

**✅ Answer: B. Use loosely coupled components**

**Explanation:** Loose coupling ensures failures in one component don't cascade to others, maintaining availability. Tight coupling = failures cascade system-wide.

**🔑 Keyword trick:** "Highly available + recommended architecture pattern" → **Loosely coupled components**

Simple rule: **tight coupling = bad**, **loose coupling = always right** for architecture questions.

---

### Q8
**Which of the following acts as a virtual firewall at the Amazon EC2 instance level to control traffic for one or more instances?**

- A. Access keys
- B. Virtual private gateways
- C. Security groups
- D. Access Control Lists (ACL)

**✅ Answer: C. Security groups**

**Explanation:** Security groups are the instance-level virtual firewall. ACLs operate at the subnet level. Access keys are authentication credentials. Virtual private gateways are VPN endpoints.

**🔑 Keyword trick:**
- "Virtual firewall + instance level" → **Security Groups**
- "Virtual firewall + subnet level" → **Network ACLs**

---

### Q9
**Fault tolerance refers to:**

- A. The ability of an application to accommodate growth without changing design
- B. How well and how quickly an application's environment can have lost data restored
- C. How secure your application is
- D. The built-in redundancy of an application's components

**✅ Answer: D. The built-in redundancy of an application's components**

**Explanation:** Fault tolerance = system continues operating despite component failures through built-in redundancy.

**🔑 Key architectural concepts:**
| Concept | Definition |
|---|---|
| **Fault tolerance** | Built-in redundancy, system continues despite failures |
| **High availability** | Minimize downtime, rapid recovery |
| **Scalability** | Accommodate growth without redesign |
| **Elasticity** | Scale up and down dynamically |
| **Durability** | Data persists without corruption |
| **Reliability** | Perform intended function correctly and consistently |

---

### Q10
**Which of the following statements are CORRECT regarding AWS Global Accelerator?**

- A. Global Accelerator is a good fit for non-HTTP use cases
- B. Global Accelerator can be used to host static websites
- C. Global Accelerator provides static IP addresses that act as a fixed entry point to your applications
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** Global Accelerator supports TCP/UDP (non-HTTP) and provides two static anycast IP addresses. Static website hosting is CloudFront's use case, not Global Accelerator.

**🔑 Global Accelerator vs CloudFront:**
| Feature | Global Accelerator | CloudFront |
|---|---|---|
| Protocol | TCP, UDP, HTTP | HTTP/HTTPS only |
| Static IPs | ✅ Yes (2 anycast IPs) | ❌ No |
| Caching | ❌ No | ✅ Yes |
| Static websites | ❌ No | ✅ Yes |
| Non-HTTP apps | ✅ Yes | ❌ No |

---

## DOMAIN 2 — Security and Compliance (30%)

---

### Q11
**Which AWS service or feature helps restrict the AWS services, resources, and individual API actions the users and roles in each member account can access?**

- A. Amazon Cognito
- B. AWS Organizations
- C. AWS Shield
- D. AWS Firewall Manager

**✅ Answer: B. AWS Organizations**

**Explanation:** Service Control Policies (SCPs) in AWS Organizations set maximum permission boundaries for member accounts, restricting what services, resources, and API actions are accessible.

**🔑 Keyword trick:** "Restrict services + API actions + member accounts" → **AWS Organizations (SCPs)**

---

### Q12
**Under the AWS shared responsibility model, what are the customer's responsibilities?**

- A. Security of data in transit
- B. Data integrity authentication
- C. Storage device decommissioning
- D. A & B

**✅ Answer: D. A & B**

**Explanation:** Data in transit security (implementing TLS/SSL) and data integrity authentication are customer responsibilities. Storage device decommissioning is AWS's responsibility (physical hardware).

**🔑 Shared Responsibility recap:**
- **Data in transit security** → Customer (implement TLS/SSL)
- **Data integrity** → Customer
- **Storage device decommissioning** → AWS (physical hardware)
- **Encryption at rest** → Customer (opt-in)

---

### Q13
**Under the AWS shared responsibility model, which of the following is a responsibility of AWS?**

- A. Enabling server-side encryption for objects stored in S3
- B. Applying AWS IAM security policies
- C. Patching the operating system on an Amazon EC2 instance
- D. Applying updates to the hypervisor

**✅ Answer: D. Applying updates to the hypervisor**

**Explanation:** AWS manages and updates the hypervisor layer. S3 encryption, IAM policies, and EC2 OS patching are all customer responsibilities.

**🔑 Responsibility layers:**
```
Physical Hardware  → AWS
Hypervisor         → AWS ← this question
Guest OS (EC2)     → Customer
Application        → Customer
Data               → Customer
```

**🔑 Keyword trick:** "Hypervisor" → **always AWS responsibility**

---

### Q14
**Which of the following allows an application running on an Amazon EC2 instance to securely write data to an Amazon S3 bucket without using long term credentials?**

- A. Amazon Cognito
- B. AWS Shield
- C. AWS IAM role
- D. AWS IAM user access key

**✅ Answer: C. AWS IAM role**

**Explanation:** IAM roles provide temporary credentials automatically to EC2 instances. Access keys are long-term credentials — storing them on instances is a security anti-pattern.

**🔑 Best practice:** ❌ Never store access keys on EC2. ✅ Attach IAM role → AWS auto-rotates temporary credentials.

**🔑 Keyword trick:** "EC2 accessing AWS services + no long-term credentials + securely" → **IAM Role**

---

### Q15
**Which of the following allows AWS users to manage cost allocations for billing?**

- A. Tagging resources
- B. Limiting who can create resources
- C. Adding a secondary payment method
- D. Running all operations on a single AWS account

**✅ Answer: A. Tagging resources**

**Explanation:** Cost allocation tags label resources by project, department, or environment, enabling cost breakdown in billing reports and Cost Explorer. Single account actually makes cost separation harder — multi-account + Organizations is the best practice.

**🔑 Keyword trick:** "Manage cost allocations + billing + track by project/department" → **Tagging resources (Cost Allocation Tags)**

---

### Q16
**Which of the following tasks can only be performed after signing in with AWS account root user credentials?**

- A. Closing an AWS account
- B. Creating a new IAM policy
- C. Changing AWS Support plans
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** Closing an AWS account and changing AWS Support plans are root user exclusive tasks. Creating IAM policies can be done by any authorized IAM user with appropriate permissions.

**🔑 Root user exclusive tasks:**
- Close an AWS account ✓
- Change AWS Support plan ✓
- Enable MFA delete on S3 buckets
- Create/delete account-level billing information
- Activate IAM access to the Billing console
- Register as a seller in AWS Marketplace

---

### Q17
**Which of the following describes a security best practice that can be implemented using AWS IAM?**

- A. Disable AWS Management Console access for all users
- B. Generate secret keys for every IAM user
- C. Grant permissions to users who are required to perform a given task only
- D. Store AWS credentials within Amazon EC2 instances

**✅ Answer: C. Grant permissions to users who are required to perform a given task only**

**Explanation:** The principle of least privilege — grant only the permissions needed for specific tasks. Storing credentials on EC2 is a security anti-pattern. Generating keys for every user is not best practice. Disabling Console access for all is overly restrictive.

**🔑 IAM best practices:**
- Least privilege ✓
- Enable MFA
- Use IAM roles instead of access keys
- Never store credentials on EC2
- Never share credentials
- Rotate access keys regularly

---

### Q18
**A company needs protection from expanded DDoS attacks on its website and assistance from AWS experts during such events. Which AWS managed service will meet these requirements?**

- A. AWS Shield Advanced
- B. AWS Firewall Manager
- C. AWS WAF
- D. Amazon GuardDuty

**✅ Answer: A. AWS Shield Advanced**

**Explanation:** Shield Advanced provides enhanced DDoS protection PLUS access to the AWS Shield Response Team (SRT) — AWS experts who assist during active attacks. Shield Standard is free but has no expert assistance.

**🔑 Shield Standard vs Shield Advanced:**
| Feature | Shield Standard | Shield Advanced |
|---|---|---|
| Cost | **Free** | Paid |
| DDoS protection | Basic | Enhanced |
| AWS expert assistance (SRT) | ❌ | ✅ |
| Real-time attack visibility | ❌ | ✅ |
| Cost protection during attacks | ❌ | ✅ |

**🔑 Keyword trick:** "DDoS + AWS expert assistance" → **Shield Advanced**

---

### Q19
**A user needs to regularly audit and evaluate the setup of all AWS resources, identify non-compliant accounts, and be notified when a resource changes. Which AWS service can be used?**

- A. AWS Trusted Advisor
- B. AWS Config
- C. AWS Resource Access Manager
- D. AWS Systems Manager

**✅ Answer: B. AWS Config**

**Explanation:** AWS Config continuously records resource configurations, evaluates against compliance rules, and sends notifications when changes occur. Trusted Advisor gives best practice recommendations. Resource Access Manager shares resources across accounts. Systems Manager is operational management.

**🔑 AWS Config core capabilities:**
- **Record** configuration history of AWS resources
- **Evaluate** resources against compliance rules
- **Notify** via SNS when configurations change
- **Remediate** non-compliant resources automatically

**🔑 CloudTrail vs Config:**
- **CloudTrail** → WHO made the API call (identity + action + when)
- **Config** → WHAT changed in the resource configuration + is it compliant?

---

### Q20
**Which can be used to run a bootstrap script while launching an EC2 instance?**

- A. EC2 instance AMI data
- B. EC2 instance metadata
- C. EC2 instance user data
- D. EC2 instance configuration data

**✅ Answer: C. EC2 instance user data**

**Explanation:** User data is where you provide scripts that run automatically when an EC2 instance first starts. Metadata provides info ABOUT the running instance (ID, IP, role). AMI is the template used to create the instance.

**🔑 EC2 data types:**
| Type | Purpose |
|---|---|
| **User data** | Bootstrap scripts run at launch |
| **Metadata** | Instance info accessible from within (IP, ID, role) |
| **AMI** | Template/image used to create the instance |

**🔑 Keyword trick:** "Bootstrap script + launch EC2" → **EC2 user data**

---

### Q21
**Which AWS service can be used to track unauthorized API calls?**

- A. AWS Config
- B. AWS CloudTrail
- C. AWS Trusted Advisor
- D. Amazon Inspector

**✅ Answer: B. AWS CloudTrail**

**Explanation:** CloudTrail logs every API call including unauthorized or suspicious ones. Config tracks resource configuration changes. Trusted Advisor gives recommendations. Inspector scans for vulnerabilities.

**🔑 CloudTrail triggers:**
- "API calls" → CloudTrail
- "Who did what" → CloudTrail
- "Audit trail" → CloudTrail
- "Unauthorized calls" → CloudTrail
- "Governance/compliance/auditing" → CloudTrail

---

### Q22
**A company would like to audit requests made to an S3 bucket. Which S3 feature would you recommend?**

- A. S3 Versioning
- B. S3 Access Logs
- C. S3 Cross-Region Replication (CRR)
- D. S3 Bucket Policies

**✅ Answer: B. S3 Access Logs**

**Explanation:** S3 Access Logs record detailed information about every request to an S3 bucket (requester, action, time, response status). Versioning keeps object versions. CRR replicates to another Region. Bucket Policies control access.

**🔑 S3 Access Logs vs CloudTrail for S3:**
- **S3 Access Logs** → per-request logging (object-level operations), stored in another S3 bucket
- **CloudTrail** → management-level API logging (bucket creation, policy changes)

**🔑 Keyword trick:** "Audit requests to S3 bucket + per-request detail" → **S3 Access Logs**

---

### Q23
**During a compliance review, an auditor requires a copy of the AWS SOC 2 report. Which service should be used?**

- A. AWS Personal Health Dashboard
- B. AWS Trusted Advisor
- C. AWS Artifact
- D. Amazon S3

**✅ Answer: C. AWS Artifact**

**Explanation:** AWS Artifact is the self-service portal for downloading AWS compliance reports including SOC 1, SOC 2, SOC 3, PCI DSS, and ISO certifications.

**🔑 Keyword trick:** "SOC 2 / PCI DSS / ISO / compliance reports + auditors" → **AWS Artifact**

---

### Q24
**A user would like to encrypt data that is received, stored, and managed by AWS CloudTrail. Which AWS service will provide this capability?**

*(See Mock 3 Q23 — repeated)*

**✅ Answer: C. AWS KMS**

---

### Q25
**Which AWS service provides the ability to detect inadvertent data leaks of PII and user credential data?**

*(See Mock 3 Q21 — repeated)*

**✅ Answer: C. Amazon Macie**

---

## DOMAIN 3 — Cloud Technology and Services (34%)

---

### Q26
**Which AWS hybrid storage service enables a user's on-premises applications to seamlessly use AWS Cloud storage?**

- A. AWS Backup
- B. Amazon Connect
- C. AWS Direct Connect
- D. AWS Storage Gateway

**✅ Answer: D. AWS Storage Gateway**

**Explanation:** Storage Gateway bridges on-premises environments with AWS Cloud storage. Connect is a contact center. Direct Connect is a network connection (not storage). AWS Backup is a centralized backup service.

**🔑 Storage Gateway modes:**
- **File Gateway** → NFS/SMB to S3
- **Volume Gateway** → iSCSI block storage
- **Tape Gateway** → virtual tape library

**🔑 Keyword trick:** "Hybrid storage + on-premises + seamlessly use AWS Cloud storage" → **AWS Storage Gateway**

---

### Q27
**What is the most efficient way to establish network connectivity from on-premises to multiple VPCs in different AWS Regions?**

- A. Use AWS Direct Connect
- B. Use AWS VPN
- C. Use AWS Client VPN
- D. Use an AWS Transit Gateway

**✅ Answer: D. AWS Transit Gateway**

**Explanation:** Transit Gateway connects on-premises networks and multiple VPCs across Regions through a single hub. Direct Connect alone doesn't handle routing to multiple VPCs across Regions. VPN doesn't scale efficiently. Client VPN is for individual user access.

**🔑 Keyword trick:** "Multiple VPCs + different Regions + on-premises + single connection" → **AWS Transit Gateway**

---

### Q28
**Which AWS service or feature allows the user to manage cross-region application traffic?**

- A. Amazon AppStream 2.0
- B. Amazon VPC
- C. Elastic Load Balancer
- D. Amazon Route 53

**✅ Answer: D. Amazon Route 53**

**Explanation:** Route 53 is AWS's global DNS service that routes traffic across Regions using latency-based, geolocation, failover, and weighted routing policies. ELB distributes traffic within a Region.

**🔑 ELB vs Route 53:**
- **ELB** → distributes traffic **within** a Region (across AZs/instances)
- **Route 53** → routes traffic **across** Regions (global DNS)

---

### Q29
**Which AWS service or feature allows a user to easily scale connectivity among thousands of VPCs?**

- A. VPC peering
- B. AWS Transit Gateway
- C. AWS Direct Connect
- D. AWS Global Accelerator

**✅ Answer: B. AWS Transit Gateway**

**Explanation:** Transit Gateway scales to thousands of VPC connections through one hub. VPC Peering requires individual connections between each pair (1000 VPCs = ~500,000 connections). Direct Connect is on-premises to AWS. Global Accelerator improves performance, not VPC connectivity.

**🔑 Keyword trick:** "Thousands of VPCs + single hub + scale" → **AWS Transit Gateway**

---

### Q30
**What is the purpose of having an internet gateway within a VPC?**

- A. To create a VPN connection to the VPC
- B. To allow communication between the VPC and the Internet
- C. To impose bandwidth constraints on internet traffic
- D. To load balance traffic from the Internet across Amazon EC2 instances

**✅ Answer: B. To allow communication between the VPC and the Internet**

**Explanation:** Internet Gateway enables bidirectional communication between VPC resources and the public internet. VPN = Virtual Private Gateway. Bandwidth constraints = not a feature. Load balancing = ELB.

**🔑 VPC component cheat sheet:**
| Component | Purpose |
|---|---|
| **Internet Gateway** | Connect VPC to the internet (bidirectional) |
| **NAT Gateway** | Private subnet → outbound internet only |
| **Virtual Private Gateway** | VPN connection endpoint on AWS side |
| **VPC Endpoint** | Private access to AWS services without internet |
| **Transit Gateway** | Hub connecting multiple VPCs + on-premises |

---

### Q31
**Which components are required to build a successful site-to-site VPN connection on AWS?**

- A. Virtual private gateway
- B. NAT gateway
- C. Customer gateway
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** Site-to-Site VPN requires: Virtual Private Gateway (AWS side) + Customer Gateway (on-premises side). NAT Gateway is for outbound internet access from private subnets — unrelated to VPN.

**🔑 Site-to-Site VPN components:**
| Component | Location | Purpose |
|---|---|---|
| **Virtual Private Gateway** | AWS side | VPN endpoint attached to VPC |
| **Customer Gateway** | On-premises side | Represents on-premises router/device |
| **VPN Tunnel** | Between both | Encrypted connection (2 tunnels for redundancy) |

---

### Q32
**A company must ensure that its endpoint for a database instance remains the same after a single Availability Zone service interruption, with no manual administrative intervention. How can these requirements be met?**

- A. Use multiple Amazon Route 53 routes to the standby database instance endpoint hosted on AWS Storage Gateway
- B. Configure Amazon RDS Multi-Availability Zone deployments with automatic failover to the standby
- C. Add multiple Application Load Balancers and deploy the database instance with AWS Elastic Beanstalk
- D. Deploy a single Network Load Balancer to distribute incoming traffic across multiple Amazon CloudFront origins

**✅ Answer: B. Configure Amazon RDS Multi-Availability Zone deployments with automatic failover to the standby**

**Explanation:** Multi-AZ RDS maintains a standby replica in a different AZ and automatically fails over while keeping the same endpoint DNS name — applications reconnect without configuration changes.

**🔑 Multi-AZ key facts:**
- Synchronous replication to standby
- Automatic failover in 1-2 minutes
- **Same endpoint DNS name** — no reconfiguration needed
- Standby cannot serve read traffic

---

### Q33
**Which AWS managed service can be used to distribute traffic between one or more Amazon EC2 instances?**

- A. NAT gateway
- B. Elastic Load Balancing
- C. Amazon Athena
- D. AWS PrivateLink

**✅ Answer: B. Elastic Load Balancing**

**Explanation:** ELB distributes incoming traffic across multiple EC2 instances. NAT Gateway enables outbound internet access. Athena is a SQL query service for S3. PrivateLink is for private connectivity to AWS services.

**🔑 ELB types:**
| Type | Layer | Use Case |
|---|---|---|
| **ALB** | Layer 7 | URL path routing, web apps |
| **NLB** | Layer 4 | Extreme performance, static IP |
| **GLB** | Layer 3 | Third-party virtual appliances |
| **Classic** | Layer 4/7 | Legacy |

---

### Q34
**A company needs to use a serverless interactive query service to analyze data in Amazon S3 supporting standard SQL. Which AWS service will meet these requirements?**

*(See Mock 2 — repeated concept)*

**✅ Answer: Amazon Athena**

---

### Q35
**Which AWS service offers persistent storage for a file system?**

- A. Amazon S3
- B. Amazon EC2 instance store
- C. Amazon Elastic Block Store (Amazon EBS)
- D. Amazon ElastiCache

**✅ Answer: C. Amazon EBS**

**Explanation:** EBS provides persistent block storage — data survives EC2 instance stop/start. Instance Store is ephemeral (lost on stop/terminate). S3 is object storage (not a file system). ElastiCache is in-memory caching.

**🔑 Storage persistence:**
| Storage | Persistent? | Type |
|---|---|---|
| **EBS** | ✅ Yes | Block, survives stop/start |
| **Instance Store** | ❌ No | Ephemeral, lost on stop/terminate |
| **EFS** | ✅ Yes | File system, shared |
| **S3** | ✅ Yes | Object storage |

**🔑 Keyword trick:** "Persistent" always eliminates Instance Store.

---

### Q36
**Which AWS service can be used in the application deployment process?**

- A. AWS AppSync
- B. AWS Batch
- C. AWS CodePipeline
- D. AWS DataSync

**✅ Answer: C. AWS CodePipeline**

**Explanation:** CodePipeline is AWS's fully managed CI/CD service that automates build, test, and deploy phases. AppSync is a GraphQL API service. Batch runs batch computing jobs. DataSync transfers data between on-premises and AWS.

**🔑 AWS developer tools:**
| Service | Purpose |
|---|---|
| **CodeCommit** | Source code repository (Git) |
| **CodeBuild** | Compile, test, package code |
| **CodeDeploy** | Deploy to EC2, Lambda, on-premises |
| **CodePipeline** | Orchestrates full CI/CD pipeline |

---

### Q37
**Which AWS service can host a static website with the LEAST effort?**

- A. Amazon S3 Glacier
- B. Amazon S3
- C. AWS Storage Gateway
- D. Amazon EFS

**✅ Answer: B. Amazon S3**

**Explanation:** S3 has built-in static website hosting enabled with a single setting — no servers required. Glacier is archive storage. Storage Gateway is for hybrid connectivity. EFS is a shared file system for EC2.

**🔑 S3 static website hosting:**
- Enable with single setting in S3 console
- Supports HTML, CSS, JavaScript, images
- No server management
- Can pair with CloudFront for global delivery
- Does NOT support server-side processing (PHP, Node.js)

**🔑 Static vs Dynamic:**
- "Static website + least effort" → **S3**
- "Dynamic website + server-side processing" → **EC2 / Elastic Beanstalk**

---

### Q38
**Which is a container service of AWS?**

- A. AWS Elastic Beanstalk
- B. Amazon Simple Notification Service
- C. Amazon SageMaker
- D. AWS Fargate

**✅ Answer: D. AWS Fargate**

**Explanation:** Fargate is AWS's serverless compute engine for containers. Elastic Beanstalk is PaaS (not specifically containers). SNS is a messaging service. SageMaker is for ML model building.

**🔑 Container services:**
| Service | Purpose |
|---|---|
| **ECR** | Store container images |
| **ECS** | Run and orchestrate containers |
| **EKS** | Managed Kubernetes |
| **Fargate** | Serverless compute for containers |

**🔑 Fargate vs ECS:**
- **ECS** → you manage underlying EC2 instances
- **Fargate** → AWS manages underlying infrastructure

---

### Q39
**A company must store critical business data in Amazon S3 with a backup to another AWS Region. How can this be achieved?**

- A. Use Amazon CloudFront CDN to cache data globally
- B. Set up Amazon S3 cross-region replication to another AWS Region
- C. Configure the AWS Backup service to back up to the data to another AWS Region
- D. Take Amazon S3 bucket snapshots and copy that data to another AWS Region

**✅ Answer: B. Set up Amazon S3 cross-region replication to another AWS Region**

**Explanation:** S3 CRR automatically and continuously replicates objects from a source bucket to a destination bucket in a different Region. CloudFront is for content delivery, not backup. S3 doesn't have native "snapshots."

**🔑 S3 CRR key facts:**
- Requires versioning on both source and destination buckets
- Replicates new objects automatically
- Can replicate to different AWS accounts
- Preserves metadata, ACLs, and encryption

---

### Q40
**A firm wants to maintain the same data on S3 between its production account and multiple test accounts. Which technique should you use to copy data into multiple test accounts while retaining object metadata?**

- A. Amazon S3 Transfer Acceleration
- B. Amazon S3 Storage Classes
- C. Amazon S3 Replication
- D. Amazon S3 Bucket Policy

**✅ Answer: C. Amazon S3 Replication**

**Explanation:** S3 Replication (CRR or SRR) automatically copies objects between buckets while preserving metadata, tags, ACLs, and object versions. Transfer Acceleration speeds uploads. Storage Classes define how data is stored. Bucket Policy controls access.

**🔑 S3 Replication types:**
| Type | Use Case |
|---|---|
| **CRR** | Different Regions, can be different accounts |
| **SRR** | Same Region, can be different accounts |

---

### Q41
**A user is planning to launch two additional Amazon EC2 instances to increase availability. Which action should the user take?**

- A. Launch the instances across multiple Availability Zones in a single AWS Region
- B. Launch the instances as EC2 Reserved Instances in the same AWS Region and Availability Zone
- C. Launch the instances in multiple AWS Regions but in the same Availability Zone
- D. Launch the instances as EC2 Spot Instances in the same AWS Region but in different Availability Zones

**✅ Answer: A. Launch the instances across multiple Availability Zones in a single AWS Region**

**Explanation:** Multiple AZs within a Region is the standard approach for high availability. Same AZ = single point of failure. Spot Instances can be interrupted — not for availability. Reserved Instances is a pricing model, not an availability strategy.

**🔑 Availability principles:**
- **Multiple AZs** → protects against AZ failure (standard HA)
- **Multiple Regions** → protects against regional failure (DR)
- **Spot Instances** → never for availability requirements

---

### Q42
**A company wants to set up a highly available workload in AWS with a disaster recovery plan that will allow the company to recover in case of a regional service interruption. Which configuration will meet these requirements?**

- A. Run on two AZs in one Region, using additional AZs in the same Region for the DR site
- B. Run on two AZs in one Region, using another AWS Region for the DR site
- C. Run on two AZs in one Region, using a local AWS Region for the DR site
- D. Run across two AWS Regions, using a third AWS Region for the DR site

**✅ Answer: B. Run on two Availability Zones in one AWS Region, using another AWS Region for the disaster recovery site**

**Explanation:** Two separate requirements: HA = multiple AZs in same Region. Regional DR = completely different Region. Additional AZs in same Region don't protect against regional failures. Using two primary Regions is unnecessarily complex.

**🔑 Keyword trick:**
- "High availability" → **multiple AZs in same Region**
- "Regional disaster recovery" → **different Region entirely**

---

### Q43
**Which AWS service can run a managed PostgreSQL database that provides online transaction processing (OLTP)?**

- A. Amazon DynamoDB
- B. Amazon Athena
- C. Amazon RDS
- D. Amazon EMR

**✅ Answer: C. Amazon RDS**

**Explanation:** RDS supports PostgreSQL natively and is purpose-built for OLTP. DynamoDB is NoSQL. Athena is for OLAP (analytics on S3). EMR is for big data (Hadoop, Spark).

**🔑 OLTP vs OLAP:**
| Type | Purpose | AWS Service |
|---|---|---|
| **OLTP** | Transactional, real-time, row-level | **RDS, Aurora** |
| **OLAP** | Analytical, historical, aggregations | **Redshift, Athena** |

---

### Q44
**A company is piloting a new customer-facing application on Amazon EC2 for one month. What pricing model is appropriate?**

- A. Reserved Instances
- B. Spot Instances
- C. On-Demand Instances
- D. Dedicated Hosts

**✅ Answer: C. On-Demand Instances**

**Explanation:** Short-term pilot + customer-facing = On-Demand. Reserved requires 1-3 year commitment. Spot can be interrupted (bad for customer-facing). Dedicated Hosts is expensive overkill.

**🔑 Two key signals:**
1. "One month" → rules out Reserved (1-3 year)
2. "Customer-facing" → rules out Spot (can be interrupted)
= **On-Demand**

---

### Q45
**A cloud practitioner has a data analysis workload that is infrequently executed and can be interrupted without harm. To optimize for cost, which Amazon EC2 purchasing option should be used?**

- A. On-Demand Instances
- B. Reserved Instances
- C. Spot Instances
- D. Dedicated Hosts

**✅ Answer: C. Spot Instances**

**Explanation:** Infrequently executed + can be interrupted = classic Spot Instance profile. Most cost-effective for interruptible workloads.

**🔑 Keyword trick:** "Can be interrupted + infrequent + optimize cost" → **Spot Instances**

---

### Q46
**What can be used to reduce the cost of running Amazon EC2 instances?**

- A. Spot Instances for stateless and flexible workloads
- B. Memory optimized instances for high-compute workloads
- C. Reserved Instances for sustained workloads
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** Spot (up to 90% cheaper for interruptible) and Reserved (up to 72% cheaper for sustained) both reduce EC2 costs. Memory optimized instances are more expensive than general purpose — they don't reduce cost.

**🔑 EC2 cost reduction strategies:**
| Strategy | Best For |
|---|---|
| **Spot Instances** | Stateless, fault tolerant, flexible |
| **Reserved Instances** | Steady-state, long-term, predictable |
| **Savings Plans** | Flexible commitment across EC2+Lambda+Fargate |
| **Rightsizing** | Match instance size to actual workload |

---

### Q47
**Which Amazon EC2 pricing option is best suited for applications with short-term, spiky, or unpredictable workloads that cannot be interrupted?**

- A. Spot Instances
- B. Dedicated Hosts
- C. On-Demand Instances
- D. Reserved Instances

**✅ Answer: C. On-Demand Instances**

**Explanation:** "Cannot be interrupted" eliminates Spot. "Short-term/unpredictable" eliminates Reserved. "Cannot be interrupted" + "unpredictable" = On-Demand.

**🔑 Pricing model decision tree:**
| Workload | Best Option |
|---|---|
| Steady-state + long-term | Reserved |
| Fault tolerant + interruptible | Spot |
| **Short-term + spiky + cannot be interrupted** | **On-Demand** |
| Physical isolation + BYOL | Dedicated Hosts |

---

### Q48
**The DevOps team at an IT company wants to centrally manage its servers on AWS Cloud as well as on-premise data center — collect software inventory, run commands, configure and patch servers at scale. Which AWS service would you recommend?**

- A. Config
- B. CloudFormation
- C. OpsWorks
- D. Systems Manager

**✅ Answer: D. Systems Manager**

**Explanation:** Systems Manager is purpose-built for centrally managing both AWS and on-premises servers. Key capabilities: Run Command, Patch Manager, Inventory, Parameter Store, Session Manager.

**🔑 Keyword trick:** "Centrally manage + inventory + run commands + patch + AWS AND on-premises" → **AWS Systems Manager**

---

### Q49
**Which tool can be used to monitor AWS service limits?**

- A. AWS TCO Calculator
- B. AWS Trusted Advisor
- C. AWS Personal Health Dashboard
- D. AWS Cost and Usage Report

**✅ Answer: B. AWS Trusted Advisor**

**Explanation:** Trusted Advisor's Service Quotas category checks usage against AWS limits and warns when approaching them. TCO Calculator estimates migration costs. Personal Health Dashboard shows service health events. Cost and Usage Report is detailed billing data.

**🔑 Trusted Advisor's 5 categories (C-P-S-F-S):**
- **C**ost Optimization
- **P**erformance
- **S**ecurity
- **F**ault Tolerance
- **S**ervice Quotas ← this question

---

### Q50
**AWS Trusted Advisor provides recommendations on which of the following?**

- A. Cost optimization
- B. Auditing
- C. Performance
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** Cost Optimization and Performance are both Trusted Advisor categories. Auditing is handled by AWS CloudTrail, not Trusted Advisor.

---

### Q51
**Which AWS services can be used as infrastructure automation tools?**

*(See Mock 3 Q48 — repeated)*

**✅ Answer: AWS CloudFormation + AWS OpsWorks**

---

### Q52
**What can be used to automate and manage secure, well-architected, multi-account AWS environments?**

- A. AWS shared responsibility model
- B. AWS Control Tower
- C. AWS Security Hub
- D. AWS Well-Architected Tool

**✅ Answer: B. AWS Control Tower**

**Explanation:** Control Tower automates landing zone setup with guardrails across all accounts. Shared responsibility model is a concept. Security Hub aggregates security findings. Well-Architected Tool reviews individual workloads.

**🔑 Distinction:**
- **Organizations** → structure (OUs, SCPs, consolidated billing)
- **Control Tower** → automation layer (landing zone, guardrails, account vending)
- **Security Hub** → aggregates security findings
- **Well-Architected Tool** → reviews individual workloads

---

### Q53
**Which AWS service enables users to create copies of resources across AWS Regions?**

*(See Mock 3 Q50 — repeated)*

**✅ Answer: AWS CloudFormation**

---

### Q54
**How should a customer forecast the future costs for running a new web application?**

- A. Amazon Aurora Backtrack
- B. Amazon CloudWatch Billing Alarms
- C. AWS Pricing Calculator
- D. AWS Cost and Usage Report

**✅ Answer: C. AWS Pricing Calculator**

**Explanation:** Pricing Calculator estimates future costs for new applications before deployment. Cost and Usage Report is for existing running resources. CloudWatch Billing Alarms alert on actual spending. Aurora Backtrack rewinds a database — completely unrelated.

---

### Q55
**Which AWS service allows you to quickly and easily add user sign-up, sign-in, and access control to web and mobile applications?**

- A. AWS Identity and Access Management (IAM)
- B. AWS Single Sign-On (SSO)
- C. Amazon Cognito
- D. AWS Organizations

**✅ Answer: C. Amazon Cognito**

**Explanation:** Cognito is purpose-built for end-user authentication in web/mobile apps with social login support. IAM manages AWS service access for developers/admins. SSO manages employee access across AWS accounts and SaaS apps. Organizations manages multiple AWS accounts.

**🔑 Who are the users?**
- Your app's customers → **Cognito**
- Company employees accessing AWS → **IAM / SSO**

---

### Q56
**Which of the following is the MOST accurate when describing AWS Elastic Beanstalk?**

- A. It is a Platform as a Service (PaaS) which allows you to deploy and scale web applications and services
- B. It is a Platform as a Service (PaaS) which allows you to model and provision resources needed for an application
- C. It is an Infrastructure as Code which allows you to model and provision resources needed for an application
- D. It is an Infrastructure as a Service (IaaS) which allows you to deploy and scale web applications and services

**✅ Answer: A. PaaS which allows you to deploy and scale web applications and services**

**Explanation:** Elastic Beanstalk is PaaS — you upload code, AWS manages infrastructure. "Model and provision resources" = CloudFormation. IaC = CloudFormation. IaaS = EC2.

**🔑 Cloud model cheat sheet:**
| Service | Model |
|---|---|
| **EC2** | IaaS |
| **Elastic Beanstalk** | PaaS |
| **Lambda** | FaaS/Serverless |
| **CloudFormation** | IaC |

---

### Q57
**A data science team would like to build Machine Learning models for its projects. Which AWS service can it use?**

- A. Amazon Comprehend
- B. Amazon SageMaker
- C. Amazon Connect
- D. Amazon Polly

**✅ Answer: B. Amazon SageMaker**

**Explanation:** SageMaker is AWS's fully managed platform for building, training, and deploying custom ML models. Comprehend uses pre-built NLP ML. Polly converts text to speech. Connect is a cloud contact center.

**🔑 Keyword trick:** "Build + train + deploy custom ML models" → **SageMaker**

Pre-built ML vs custom ML:
- **SageMaker** → build YOUR OWN custom ML models
- **Rekognition, Comprehend, Polly, etc.** → pre-built ML capabilities

---

### Q58
**A company wants to allow full access to an Amazon S3 bucket for a particular user. Which element in the S3 bucket policy holds the user details that describe who needs access?**

- A. Principal
- B. Action
- C. Resource
- D. Statement

**✅ Answer: A. Principal**

**Explanation:** Principal specifies WHO gets access. Action = WHAT they can do. Resource = WHERE (which resource). Statement = the container holding all elements.

**🔑 IAM/S3 Policy structure:**
- **Principal** → WHO gets access
- **Action** → WHAT they can do (s3:GetObject, s3:PutObject)
- **Resource** → WHERE (bucket ARN)
- **Effect** → Allow or Deny
- **Statement** → container for all the above

---

### Q59
**A multinational company has just moved its infrastructure to AWS Cloud and has employees traveling to different offices around the world. How should the company set up AWS accounts?**

- A. Create an IAM user for each user in each region
- B. There is nothing to do, IAM is a global service
- C. As employees travel, they can use other employees' accounts
- D. Create 'global' permissions so users can access resources from all around the world

**✅ Answer: B. There is nothing to do, IAM is a global service**

**Explanation:** IAM is global — IAM users, roles, and policies work across all AWS Regions automatically. No region-specific configuration needed. Sharing accounts is always a security anti-pattern.

**🔑 Global AWS services (no regional config needed):**
- IAM ✓
- Route 53
- CloudFront
- AWS Organizations
- WAF (on CloudFront)

---

## DOMAIN 4 — Billing, Pricing, and Support (12%)

---

### Q60
**Which AWS Support plan provides access to architectural and operational reviews, as well as 24/7 access to Senior Cloud Support Engineers?**

- A. Basic
- B. Business
- C. Developer
- D. Enterprise

**✅ Answer: D. Enterprise**

**Explanation:** Enterprise Support provides architectural/operational reviews and 24/7 access to Senior Cloud Support Engineers. Business provides 24/7 access to Cloud Support Engineers (not Senior). Developer is business hours email only. Basic has no technical support.

**🔑 AWS Support plan distinction:**
- **Business** → 24/7 access to **Cloud Support Engineers**
- **Enterprise** → 24/7 access to **Senior Cloud Support Engineers** + architectural reviews + dedicated TAM

**🔑 Keyword trick:** "Senior engineers + architectural/operational reviews" → **Enterprise**

---

### Q61
**Which is the MINIMUM AWS Support plan that allows for one-hour target response time for support cases?**

*(See Mock 3 Q64 — repeated)*

**✅ Answer: B. Business**

---

### Q62
**A company with a Developer-level AWS Support plan cannot connect to a provisioned Amazon RDS database. Who should the developer contact for this level of support?**

- A. AWS Support using a support case
- B. AWS Professional Services
- C. AWS technical account manager
- D. AWS consulting partners

**✅ Answer: A. AWS Support using a support case**

**Explanation:** Developer Support = submit support cases through AWS Support Center (business hours email). TAM is Enterprise only. Professional Services and consulting partners are separate paid engagements.

**🔑 AWS Support plan contacts:**
| Plan | Who You Contact |
|---|---|
| **Basic** | Documentation, forums only |
| **Developer** | **AWS Support case** (business hours email) |
| **Business** | AWS Support 24/7 (chat, phone, email) |
| **Enterprise On-Ramp** | Pool of TAMs + 24/7 support |
| **Enterprise** | Dedicated TAM + 24/7 Senior engineers |

---

### Q63
**A financial services company wants to compare the cost of running IT infrastructure on-premises vs AWS Cloud. Which AWS service should they use?**

*(See earlier in Mock 4 — repeated concept)*

**✅ Answer: C. AWS Pricing Calculator**

---

### Q64
**Which of the following types are free under the Amazon S3 pricing model?**

- A. Data transferred out to an EC2 instance in the same AWS Region as the S3 bucket
- B. Data storage fee for objects stored in S3 Standard
- C. Data transferred in from the internet
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** Data transferred IN from the internet and data transferred to EC2 in the same Region are both free. S3 Standard storage is charged per GB/month.

**🔑 Amazon S3 pricing:**
| Action | Cost |
|---|---|
| **Data IN from internet** | **Free** |
| **Data OUT to EC2 same Region** | **Free** |
| Data OUT to internet | Charged per GB |
| Data OUT to different Region | Charged per GB |
| Data storage (S3 Standard) | Charged per GB/month |
| PUT/COPY/POST/LIST requests | Charged |
| GET/SELECT requests | Charged |

---

### Q65
**Which requirement must be met for a member account to be unlinked from an AWS Organizations account?**

- A. The linked account must be actively compliant with AWS SOC
- B. Both accounts must create AWS Support cases to request unlinking
- C. The member account must meet the requirements of a standalone account
- D. The payer account must be used to remove the linked account

**✅ Answer: C. The member account must meet the requirements of a standalone account**

**Explanation:** Before removal from Organizations, the member account must be able to function independently — needs its own payment method, contact information, and support plan (all previously handled by the management account).

**🔑 Keyword trick:** "Remove/unlink from Organizations" → **member account must meet standalone requirements**

---

### Q66
**Which AWS Cloud service can send alerts to customers if custom spending thresholds are exceeded?**

*(See Mock 2 — repeated)*

**✅ Answer: A. AWS Budgets**

---

### Q67
**What is the MOST effective resource for staying up to date on AWS security announcements?**

- A. AWS Personal Health Dashboard
- B. AWS Secrets Manager
- C. AWS Security Bulletins
- D. Amazon Inspector

**✅ Answer: C. AWS Security Bulletins**

**Explanation:** AWS Security Bulletins (aws.amazon.com/security/security-bulletins) is the official source for AWS security advisories and vulnerability disclosures. Personal Health Dashboard shows events affecting YOUR specific account. Secrets Manager stores credentials. Inspector scans your resources.

**🔑 Distinction:**
- **AWS Security Bulletins** → AWS's public security announcements
- **Personal Health Dashboard** → health events affecting YOUR account
- **AWS Health Dashboard (Service Health)** → overall AWS service status globally

---

### Q68
**Which Amazon S3 storage class is optimized to provide access to data with lower resiliency requirements, but rapid access when needed such as duplicate backups?**

- A. Amazon S3 Standard
- B. Amazon S3 Glacier Deep Archive
- C. Amazon S3 One Zone-Infrequent Access
- D. Amazon S3 Glacier

**✅ Answer: C. Amazon S3 One Zone-Infrequent Access**

**Explanation:** S3 One Zone-IA stores data in a single AZ (lower resiliency) at lower cost but still provides immediate/rapid access. Perfect for duplicate backups where losing one AZ won't cause data loss since primary exists elsewhere.

**🔑 S3 storage class updated cheat sheet:**
| Class | AZs | Access Speed | Use Case |
|---|---|---|---|
| S3 Standard | 3+ | Immediate | Frequent access |
| **S3 One Zone-IA** | **1** | Immediate | Lower resiliency, infrequent, duplicate data |
| S3 Standard-IA | 3+ | Immediate | Infrequent, primary data |
| S3 Glacier Flexible | 3+ | Minutes–hours | Archives |
| S3 Glacier Deep Archive | 3+ | 12-48 hours | Long-term cheapest |

---

*Last updated: Mock 4 — June 2026*
*All 4 MDs complete — ready for Claude Code interactive viewer build.*
