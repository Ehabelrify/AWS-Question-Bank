# AWS Cloud Practitioner (CLF-C02) — Question Bank

> Organized by exam domain weightings. Each question includes the answer, explanation, and keyword tricks.

---

## 🔑 MASTER KEYWORD CHEAT SHEET

| Keyword / Phrase | Always Think |
|---|---|
| **Data warehouse** | Amazon Redshift |
| **Immediate retrieval + durable + low cost** | Amazon S3 |
| **Archive + can wait hours** | Amazon S3 Glacier |
| **Serverless compute** | AWS Lambda |
| **Fault tolerant + stateless + short duration** | Spot Instances |
| **No commitment + default pricing** | On-Demand Instances |
| **1–3 year commitment** | Reserved Instances |
| **Dedicated physical server** | Dedicated Hosts / Dedicated Instances |
| **API calls + audit trail + who did what** | AWS CloudTrail |
| **Performance metrics + logs + alarms** | Amazon CloudWatch |
| **Trace/debug serverless** | AWS X-Ray |
| **Threat detection + network/account activity** | Amazon GuardDuty |
| **Resource config compliance** | AWS Config |
| **SSL/TLS certificates** | AWS Certificate Manager (ACM) |
| **Single-tenant + cryptographic keys** | AWS CloudHSM |
| **Multi-tenant key management** | AWS KMS |
| **Temporary + limited-privilege credentials** | AWS STS |
| **Social login / federated identity** | Amazon Cognito |
| **Multiple accounts + single bill** | AWS Organizations |
| **Set spending targets + alerts** | AWS Budgets |
| **Analyze/visualize past spending** | AWS Cost Explorer |
| **Estimate costs before deployment** | AWS Pricing Calculator |
| **Cost tracking per project** | Cost Allocation Tags |
| **IaC + templates** | AWS CloudFormation |
| **NFS/SMB protocol + backed by S3** | Storage Gateway File Gateway |
| **Tape backup + existing workflows** | Storage Gateway Tape Gateway |
| **iSCSI block storage** | Storage Gateway Volume Gateway |
| **Multiple VPCs + single hub connection** | AWS Transit Gateway |
| **Two VPCs directly** | VPC Peering |
| **HTTP attacks + web application** | AWS WAF |
| **DDoS protection** | AWS Shield |
| **Content delivery + low latency globally** | Amazon CloudFront + Edge Locations |
| **MySQL/PostgreSQL + auto-scaling** | Amazon Aurora |
| **NoSQL** | Amazon DynamoDB |
| **In-memory caching** | Amazon ElastiCache |
| **Real-time data streaming** | Amazon Kinesis |
| **Virtual desktop / app streaming** | Amazon AppStream 2.0 / Amazon WorkSpaces |
| **Rightsizing + best practice checks** | AWS Trusted Advisor |
| **Accidental deletion/overwrite recovery** | S3 Versioning |
| **Prevent deletion + compliance (WORM)** | S3 Object Lock |
| **Unknown/mixed access patterns** | S3 Intelligent-Tiering |
| **High availability + RDS** | Multi-AZ Deployment |
| **Read performance + RDS** | Read Replicas |
| **Automatically adjust EC2 capacity** | EC2 Auto Scaling |
| **Distribute traffic across instances** | Elastic Load Balancing (ELB) |
| **CLI/API access** | Access Keys |
| **Console login** | Username + Password |
| **SSH into EC2** | Key Pair |
| **Physical infrastructure + network devices** | AWS responsibility |
| **Data + access permissions + IAM** | Customer responsibility |
| **Microservices + independent components** | Loose Coupling |
| **Encrypt at rest** | SSE-KMS / SSE-S3 |
| **Encrypt in transit** | TLS / SSL |

---

## DOMAIN 1 — Cloud Concepts (24%)

*Covers: AWS value proposition, cloud economics, migration advantages, Well-Architected Framework*

---

### Q1
**Which AWS design principle emphasizes the reduction of interdependencies between components of an application?**

- A. Tight coupling
- B. Loose coupling
- C. Monolithic architecture
- D. Vertical scaling

**✅ Answer: B. Loose coupling**

**Explanation:** Loose coupling means components are independent — a failure or change in one does not cascade to others. This is a core AWS design principle and the foundation of microservices architecture.

**🔑 Keyword trick:** "Reduce interdependencies" = "independent components" = "microservices" → always **Loose Coupling**

---

### Q2
**A company is planning to replace its physical on-premises compute servers with AWS serverless compute services. The company wants to be able to take advantage of advanced technologies quickly after the migration. Which pillar of the AWS Well-Architected Framework does this plan represent?**

- A. Security
- B. Performance efficiency
- C. Reliability
- D. Operational excellence

**✅ Answer: B. Performance Efficiency**

**Explanation:** The Performance Efficiency pillar is about using computing resources efficiently and **adopting new/advanced technologies quickly**. Design principles include: democratize advanced technologies, go global in minutes, use serverless architectures, experiment more often.

**🔑 Keyword trick:** "Take advantage of advanced technologies" + "serverless" → **Performance Efficiency**

---

### Q3
**Which of the following is a pillar of the AWS Well-Architected Framework?**

- A. High availability
- B. Performance efficiency
- C. Continuous development
- D. Going global in minutes

**✅ Answer: B. Performance Efficiency**

**Explanation:** The 6 official pillars are: **O**perational Excellence, **S**ecurity, **R**eliability, **P**erformance Efficiency, **C**ost Optimization, **S**ustainability. Memorize with: **OSRPCS**.

High availability is a concept, not a pillar. "Going global in minutes" is a design principle, not a pillar.

**🔑 Keyword trick:** If you see "high availability" or "going global" as a pillar option → **always wrong**. Memorize the 6 pillars: OSRPCS.

---

### Q4
**A company is building a new application on AWS. The company needs the application to remain available if an individual application component fails. Which design principle should the company use?**

- A. Automation
- B. Disposable resources
- C. Rightsizing
- D. Loose coupling

**✅ Answer: D. Loose coupling**

**Explanation:** Loose coupling ensures components are independent so failure in one doesn't take down others. Tightly coupled systems fail together; loosely coupled systems fail independently.

**🔑 Keyword trick:** "Remain available if a component fails" = "isolate failures" → **Loose Coupling**

---

### Q5
**A company is running a monolithic on-premises application that does not scale and is difficult to maintain. The company plans to migrate to AWS and divide the application into microservices. Which best practice of the AWS Well-Architected Framework does this represent?**

- A. Integrate functional testing as part of AWS deployment
- B. Use automation to deploy changes
- C. Deploy the application to multiple locations
- D. Implement loosely coupled dependencies

**✅ Answer: D. Implement loosely coupled dependencies**

**Explanation:** Breaking a monolith into microservices is the textbook example of loose coupling. Each service is independent and can be updated, scaled, or fail without affecting the others.

**🔑 Keyword trick:** "Monolith → microservices" → **Loose Coupling**

---

### Q6
**Which of the following is a benefit of migrating to the AWS Cloud?**

- A. Operational resilience
- B. Discounts for products on Amazon.com
- C. Business agility
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** Operational resilience and business agility are both core AWS migration benefits. Amazon.com retail discounts have no relation to AWS Cloud services — they are separate businesses entirely.

**🔑 Keyword trick:** "Amazon.com discounts" → **always wrong**. Classic distractor.

---

### Q7
**What does the concept of agility mean in AWS Cloud computing?**

- A. The speed at which AWS resources are implemented
- B. The speed at which AWS creates new AWS Regions
- C. The ability to experiment quickly
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** Cloud agility = speed of provisioning resources + ability to experiment and fail cheaply. "Speed of creating new Regions" is an AWS infrastructure concern, not a customer-facing agility benefit.

---

### Q8
**Which of the following is a design principle of the Reliability pillar of the AWS Well-Architected Framework?**

- A. Scale globally in minutes
- B. Adopt a consumption model
- C. Automatically recover from failure
- D. Make frequent, small, reversible changes

**✅ Answer: C. Automatically recover from failure**

**Explanation:** Reliability pillar principles include: automatically recovering from failure, testing recovery procedures, scaling horizontally, stopping guessing capacity, and managing change through automation.

**🔑 Keyword trick — pillar principles:**
- "Recover from failure" → **Reliability**
- "Small reversible changes / operations as code" → **Operational Excellence**
- "Consumption model / cost awareness" → **Cost Optimization**
- "Advanced technologies / serverless" → **Performance Efficiency**

---

### Q9
**Which AWS Cloud design principle is a company using when it implements AWS CloudTrail?**

- A. Activate traceability
- B. Use serverless compute architectures
- C. Perform operations as code
- D. Go global in minutes

**✅ Answer: A. Activate traceability**

**Explanation:** CloudTrail logs every API call — who did what, when, and from where. This directly implements the "activate traceability" principle from the Security pillar of the Well-Architected Framework.

**🔑 Keyword trick:** "CloudTrail" + "design principle" → **Activate traceability**

---

### Q10
**How many Availability Zones should compute resources be provisioned across to achieve high availability?**

- A. A minimum of one
- B. A minimum of two
- C. A minimum of three
- D. A minimum of four or more

**✅ Answer: B. A minimum of two**

**Explanation:** High availability requires eliminating a single point of failure. A minimum of 2 AZs ensures that if one goes down, the other keeps the application running. In production you'd often use 3, but the exam minimum is always **two**.

---

## DOMAIN 2 — Security and Compliance (30%)

*Covers: Shared Responsibility Model, IAM, security services, compliance*

---

### Q11
**Who enables encryption of data at rest for Amazon Elastic Block Store (Amazon EBS)?**

- A. AWS
- B. The customer
- C. Both equally
- D. Third-party auditors

**✅ Answer: B. The customer**

**Explanation:** EBS encryption is available but **opt-in** — the customer must enable it. AWS provides the feature; the customer decides whether to use it. You can enable it per volume or set "EBS encryption by default" at the account level.

**🔑 Shared Responsibility trick:** AWS provides encryption *capabilities*. Customers make the *decision* to enable them.

---

### Q12
**A security engineer wants a single-tenant AWS solution to create, control, and manage their own cryptographic keys to meet regulatory compliance requirements. Which AWS service should the engineer use?**

- A. AWS Key Management Service (AWS KMS)
- B. AWS Certificate Manager (ACM)
- C. AWS CloudHSM
- D. AWS Systems Manager

**✅ Answer: C. AWS CloudHSM**

**Explanation:** CloudHSM provides a **dedicated (single-tenant)** Hardware Security Module — only you use it. KMS is multi-tenant (shared underlying hardware managed by AWS). ACM is for SSL/TLS certificates. Systems Manager is for operational management.

**🔑 Keyword trick:** "Single-tenant" + "cryptographic keys" → **CloudHSM**. "Multi-tenant key management" → **KMS**

---

### Q13
**A company needs to continuously monitor its environment to analyze network and account activity and identify potential security threats. Which AWS service should the company use?**

- A. AWS Security Hub
- B. Amazon Inspector
- C. Amazon GuardDuty
- D. AWS Config

**✅ Answer: C. Amazon GuardDuty**

**Explanation:** GuardDuty continuously monitors CloudTrail logs, VPC Flow Logs, and DNS logs using ML to detect threats automatically.

**🔑 Keyword trick:** "Continuous threat detection" + "network/account activity" → **GuardDuty**
- Security Hub = aggregates findings from multiple services
- Inspector = scans EC2/containers for vulnerabilities
- Config = tracks configuration changes

---

### Q14
**Which AWS service gives users the ability to combine existing accounts into a centrally managed hierarchy?**

- A. AWS Control Tower
- B. AWS IAM
- C. AWS Config
- D. AWS Organizations

**✅ Answer: D. AWS Organizations**

**Explanation:** AWS Organizations groups multiple accounts into Organizational Units (OUs) under a single management account. Enables consolidated billing, SCPs, and centralized governance.

---

### Q15
**Which activity can companies complete by using AWS Organizations?**

- A. Troubleshoot the performance of applications
- B. Manage service control policies (SCPs)
- C. Migrate applications to microservices
- D. Monitor the performance of applications

**✅ Answer: B. Manage service control policies (SCPs)**

**Explanation:** SCPs are exclusively an AWS Organizations feature. They define maximum permissions available to accounts in the organization.

**🔑 Keyword trick:** If you see "SCP" in an answer → **AWS Organizations** is always correct.

---

### Q16
**A user is using AWS account root user credentials to try to close an AWS account managed by AWS Organizations. The attempt is unsuccessful. What could cause this?**

- A. No MFA has been configured
- B. The root user is not assigned to the administration group
- C. The root user's password doesn't meet complexity requirements
- D. The organizational administrator has used an SCP to limit the root user permissions

**✅ Answer: D. SCP limiting root user permissions**

**Explanation:** This is a critical concept — **SCPs can restrict even the root user** when an account is part of AWS Organizations. SCPs from the parent organization override root user permissions. The root user is above IAM policies but NOT above SCPs.

**🔑 Keyword trick:** "Root user can't do something in Organizations" → **SCP restriction**

---

### Q17
**According to the AWS shared responsibility model, which task is the responsibility of the customer?**

- A. Protect the global infrastructure
- B. Configure logical access controls and protect account credentials
- C. Patch and back up Amazon Aurora
- D. Configure the security used by managed services

**✅ Answer: B. Configure logical access controls and protect account credentials**

**Explanation:** Customers always own access management (IAM) and credential security. AWS owns physical infrastructure, managed service patching, and underlying security of managed services.

**🔑 Shared Responsibility rule:**
- Physical + infrastructure → **AWS**
- IAM + data + credentials + app-level security → **Customer**

---

### Q18
**A company is using Amazon DynamoDB. Which task is the company's responsibility, according to the AWS shared responsibility model?**

- A. Patch the operating system
- B. Provision hosts
- C. Manage database access permissions
- D. Secure the operating system

**✅ Answer: C. Manage database access permissions**

**Explanation:** DynamoDB is fully managed — AWS handles hardware, OS, patching, and hosts. The customer always owns: data in the database, IAM access permissions, and encryption settings.

**🔑 Rule:** Fully managed service → customer owns **data + access permissions** only.

---

### Q19
**Under the AWS shared responsibility model, which task is the customer's responsibility when managing AWS Lambda functions?**

- A. Creating versions of Lambda functions
- B. Maintaining server and operating systems
- C. Scaling Lambda resources according to demand
- D. Updating the Lambda runtime environment

**✅ Answer: A. Creating versions of Lambda functions**

**Explanation:** AWS handles scaling, OS/server maintenance, and runtime updates for Lambda. Versioning is a deliberate customer action — publishing versions, managing aliases, controlling which version is invoked.

---

### Q20
**Which task is the responsibility of AWS, according to the AWS shared responsibility model?**

- A. Patch AWS network devices
- B. Set user password rules
- C. Patch the OS of an Amazon EC2 instance
- D. Configure security groups

**✅ Answer: A. Patch AWS network devices**

**Explanation:** AWS's physical network infrastructure is entirely AWS's responsibility. EC2 OS patching, password policies, and security group configuration are all customer responsibilities.

**🔑 Trap:** EC2 OS patching is the customer's job (unlike RDS where AWS patches the OS for you).

---

### Q21
**Which AWS service or feature offers HTTP attack protection to users running public-facing web applications?**

- A. AWS Shield
- B. Amazon GuardDuty
- C. AWS WAF
- D. AWS Trusted Advisor

**✅ Answer: C. AWS WAF**

**Explanation:** WAF operates at Layer 7 (HTTP/HTTPS) and blocks web exploits like SQL injection and XSS.

**🔑 Keyword trick:**
- "HTTP attacks / web application attacks" → **WAF**
- "DDoS attacks" → **AWS Shield**

---

### Q22
**Which encryption type can be used to protect objects at rest in Amazon S3?**

- A. Transparent Data Encryption (TDE)
- B. Server-side encryption with AWS KMS managed keys (SSE-KMS)
- C. TLS
- D. SSL

**✅ Answer: B. SSE-KMS**

**Explanation:** SSE-KMS encrypts data stored (at rest) in S3 using keys managed in AWS KMS. TLS and SSL encrypt data **in transit**. TDE is used in relational databases (Oracle, SQL Server), not S3.

**🔑 Keyword trick:**
- "At rest" → **SSE-KMS / SSE-S3 / SSE-C**
- "In transit" → **TLS / SSL**

---

### Q23
**Which actions represent best practices for using AWS IAM?**

- A. Configure a strong password policy
- B. Share the security credentials among users in the same Region
- C. Rotate access keys on a regular basis
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** Strong password policies and regular access key rotation are IAM best practices. **Sharing credentials is never acceptable** — one user = one credential set, always.

**🔑 Keyword trick:** "Share credentials" → **always wrong**. Key IAM best practices: MFA, least privilege, rotate keys, never share, never use root for daily tasks.

---

### Q24
**A system administrator wants to allow IT department users to access the AWS CLI. What is the MINIMUM credential required?**

- A. MFA code
- B. Key pair
- C. IAM user name and password
- D. AWS access keys

**✅ Answer: D. AWS access keys**

**Explanation:** The CLI authenticates using access key ID + secret access key. Username/password is for the Console. Key pairs are for EC2 SSH access. MFA adds security but isn't the base credential.

**🔑 Keyword trick:**
- **Console** → username + password
- **CLI / API** → access keys
- **EC2 SSH** → key pair

---

### Q25
**Who is responsible for decommissioning end-of-life underlying storage devices used to host data on AWS?**

- A. Customer
- B. AWS
- C. Account creator
- D. Auditing team

**✅ Answer: B. AWS**

**Explanation:** Physical hardware decommissioning (including DoD-standard data wiping or physical destruction) is entirely AWS's responsibility. Customers never interact with physical infrastructure.

---

### Q26
**A company needs to apply security rules to a subnet for Amazon EC2 instances. Which AWS service or feature can be used?**

- A. AWS WAF
- B. Network ACLs
- C. Security groups
- D. AWS Managed Services (AMS)

**✅ Answer: B. Network ACLs**

**Explanation:** Network ACLs operate at the **subnet level**. Security Groups operate at the **instance level**.

**🔑 Keyword trick:**
- "Subnet level" → **Network ACL** (stateless)
- "Instance level" → **Security Group** (stateful)

---

### Q27
**Which AWS network service or feature allows CIDR block notation when providing an IP address range?**

- A. Security groups
- B. Amazon Machine Image (AMI)
- C. Amazon Elastic Block Store (Amazon EBS)
- D. AWS Budgets

**✅ Answer: A. Security groups**

**Explanation:** Security Groups use CIDR block notation (e.g., 10.0.0.0/16) to define inbound/outbound rules. EBS, AMI, and Budgets have no relation to IP address ranges.

---

### Q28
**Which AWS service provides a scalable data warehouse solution?**

- A. Amazon S3
- B. Amazon DynamoDB
- C. Amazon Kinesis Data Streams
- D. Amazon Redshift

**✅ Answer: D. Amazon Redshift**

**Explanation:** Redshift is AWS's managed data warehouse service, designed for analytics at petabyte scale.

**🔑 Keyword trick:** "Data warehouse" = **Redshift**. Always. No exceptions.

---

## DOMAIN 3 — Cloud Technology and Services (34%)

*Covers: AWS compute, storage, database, networking, and other services*

---

### Q29
**Which is the default pricing model for Amazon EC2 instances?**

- A. On-Demand Instances
- B. Savings Plans
- C. Spot Instances
- D. Reserved Instances

**✅ Answer: A. On-Demand Instances**

**Explanation:** On-Demand is the default — launch an instance, pay by the hour/second, no commitment required. All other options require commitments or trade-offs.

---

### Q30
**A company runs thousands of simultaneous simulations using AWS Batch. Each simulation is stateless, fault tolerant, and runs for up to 3 hours. Which pricing model enables the company to optimize costs?**

- A. Reserved Instances
- B. Spot Instances
- C. On-Demand Instances
- D. Dedicated Instances

**✅ Answer: B. Spot Instances**

**Explanation:** Stateless + fault tolerant + short duration = perfect Spot Instance workload. Spot can be interrupted but since the simulation is stateless and restartable, interruptions don't matter.

**🔑 Keyword trick:** "Stateless + fault tolerant + restartable + cost optimize" → **Spot Instances** every time.

---

### Q31
**A company wants to use Amazon EC2 instances to run a stateless and restartable process after business hours. Which instance purchasing option is MOST cost-effective?**

- A. Spot Instances
- B. Reserved Instances
- C. Dedicated Hosts
- D. On-Demand Instances

**✅ Answer: A. Spot Instances**

**Explanation:** Same pattern — stateless, restartable, and timing is flexible. Spot is the cheapest option when workloads can tolerate interruption.

---

### Q32
**Which AWS service gives users the ability to use protocols such as NFS to store and retrieve objects in Amazon S3?**

- A. Amazon FSx for Lustre
- B. AWS Storage Gateway volume gateway
- C. AWS Storage Gateway file gateway
- D. Amazon Elastic File System (Amazon EFS)

**✅ Answer: C. AWS Storage Gateway file gateway**

**Explanation:** File Gateway bridges on-premises NFS/SMB access directly to S3 object storage.

**🔑 Storage Gateway types:**
- **File Gateway** → NFS/SMB to S3
- **Volume Gateway** → iSCSI block storage
- **Tape Gateway** → virtual tape library for existing backup software

---

### Q33
**A company is using a third-party service to back up 10 TB of data to a tape library. The on-premises backup server is running out of space. The company wants to use AWS without changing its existing backup workflows. Which AWS service should be used?**

- A. Amazon EBS
- B. AWS Storage Gateway
- C. Amazon ECS
- D. AWS Lambda

**✅ Answer: B. AWS Storage Gateway (Tape Gateway)**

**Explanation:** Storage Gateway's Tape Gateway presents itself as a virtual tape library (VTL) to existing backup software, requiring **zero workflow changes**.

**🔑 Keyword trick:** "Tape backup + existing workflows + no changes" → **Storage Gateway Tape Gateway**

---

### Q34
**Which AWS service should a cloud engineer use to view API calls to AWS services?**

- A. Amazon CloudWatch
- B. AWS CloudTrail
- C. AWS Config
- D. AWS Artifact

**✅ Answer: B. AWS CloudTrail**

**Explanation:** CloudTrail records every API call made to AWS services — who, what, when, from where.

**🔑 Keyword trick:**
- "API calls + who did what + audit" → **CloudTrail**
- "Performance metrics + logs + alarms" → **CloudWatch**
- "Resource config compliance" → **Config**
- "Compliance reports/agreements" → **Artifact**

---

### Q35
**A company wants to troubleshoot and debug a serverless application deployed in the AWS Cloud. Which AWS service should they use?**

- A. AWS CloudTrail
- B. Amazon CloudWatch
- C. AWS X-Ray
- D. AWS Config

**✅ Answer: C. AWS X-Ray**

**Explanation:** X-Ray provides distributed tracing, showing exactly where bottlenecks or errors occur across services like Lambda, API Gateway, and DynamoDB.

**🔑 Keyword trick:** "Debug/trace serverless" → **X-Ray**. "Monitor logs/metrics" → **CloudWatch**

---

### Q36
**A company needs to connect multiple VPCs and on-premises networks through a single network connection to the AWS Cloud. Which solution meets this requirement?**

- A. VPC Peering
- B. AWS Direct Connect
- C. AWS Transit Gateway
- D. AWS VPN

**✅ Answer: C. AWS Transit Gateway**

**Explanation:** Transit Gateway acts as a central hub connecting multiple VPCs and on-premises networks through one point ("hub and spoke" model). VPC Peering connects only two VPCs directly and doesn't scale well.

**🔑 Keyword trick:** "Multiple VPCs + single connection" → **Transit Gateway**. "Two VPCs directly" → **VPC Peering**

---

### Q37
**A company wants to manage its infrastructure as code in the AWS Cloud. Which AWS service meets this requirement?**

- A. AWS CloudFormation
- B. AWS Cloud9
- C. AWS Elastic Beanstalk
- D. AWS CloudShell

**✅ Answer: A. AWS CloudFormation**

**Explanation:** CloudFormation provisions AWS infrastructure using JSON or YAML templates. Cloud9 is a cloud IDE, Elastic Beanstalk is PaaS, CloudShell is a browser CLI.

**🔑 Keyword trick:** "Infrastructure as code + templates" → **CloudFormation**

---

### Q38
**A company is designing an identity access management solution. The company wants users to be able to use their social media, email, or online shopping accounts to access the application. Which AWS service provides this functionality?**

- A. AWS IAM
- B. Amazon Cognito
- C. AWS STS
- D. AWS Directory Service

**✅ Answer: B. Amazon Cognito**

**Explanation:** Cognito supports federated identity — users can sign in using Google, Facebook, Amazon, Apple, and other external identity providers.

**🔑 Keyword trick:** "Sign in with social media / external accounts / federated identity" → **Cognito**

---

### Q39
**A company needs to continuously monitor its environment to analyze network and account activity and identify potential security threats. Which AWS service should the company use?**

*(See Q13 — duplicate topic)*

**✅ Answer: Amazon GuardDuty**

---

### Q40
**What can a user accomplish using AWS CloudTrail?**

- A. Generate an IAM user credentials report
- B. Record API calls made to AWS services
- C. Assess the compliance of AWS resource configurations with policies
- D. Ensure EC2 instances are patched with the latest security updates

**✅ Answer: B. Record API calls made to AWS services**

**Explanation:**
- IAM credentials report → IAM built-in feature
- Config compliance → **AWS Config**
- EC2 patching → **AWS Systems Manager Patch Manager**
- API calls → **CloudTrail**

---

### Q41
**Which AWS service or tool can be used to consolidate payments for a company with multiple AWS accounts?**

- A. AWS Cost and Usage Report
- B. AWS Organizations
- C. Cost Explorer
- D. AWS Budgets

**✅ Answer: B. AWS Organizations**

**Explanation:** Consolidated billing is a core feature of AWS Organizations — all linked accounts roll up into the management account for one combined bill.

**🔑 Keyword trick:** "Multiple accounts + single payment" → **AWS Organizations**

---

### Q42
**A company is exploring the use of the AWS Cloud and needs to create a cost estimate for a project before the infrastructure is provisioned. Which AWS service can be used?**

- A. AWS Cost Explorer
- B. AWS Budgets
- C. AWS Pricing Calculator
- D. AWS Trusted Advisor

**✅ Answer: C. AWS Pricing Calculator**

**Explanation:** Pricing Calculator lets you model architecture and estimate costs before deploying anything.

**🔑 Keyword trick:**
- "Estimate before deployment" → **Pricing Calculator**
- "Analyze actual spending" → **Cost Explorer**
- "Alerts on spending targets" → **Budgets**

---

### Q43
**A company is storing sensitive customer data in an Amazon S3 bucket and wants to protect the data from accidental deletion or overwriting. Which S3 feature should be used?**

- A. S3 Replication
- B. S3 Object Lock
- C. S3 Versioning
- D. S3 Lifecycle policies

**✅ Answer: C. S3 Versioning**

**Explanation:** Versioning keeps multiple versions of an object so accidental deletions or overwrites can be recovered. Object Lock *prevents* deletion entirely (WORM) — used for compliance.

**🔑 Keyword trick:**
- "Accidental deletion/overwrite + recovery" → **S3 Versioning**
- "Prevent deletion entirely + compliance" → **S3 Object Lock**

---

### Q44
**A cloud engineer wants to store data in Amazon S3. The engineer will access some of the data yearly and some daily. Which S3 storage class is MOST cost-effective?**

- A. S3 Standard
- B. S3 Glacier Deep Archive
- C. S3 One Zone-IA
- D. S3 Intelligent-Tiering

**✅ Answer: D. S3 Intelligent-Tiering**

**Explanation:** Mixed/unpredictable access patterns = Intelligent-Tiering. It automatically moves objects between tiers based on access patterns.

**🔑 S3 storage class rules:**
- "Frequent access" → **S3 Standard**
- "Unknown/mixed patterns" → **Intelligent-Tiering**
- "Infrequent but predictable" → **S3-IA**
- "Rarely accessed + archive" → **Glacier**
- "Cheapest + hours to retrieve" → **Glacier Deep Archive**

---

### Q45
**Which of the following is the lowest-cost, durable storage option for retaining database backups for immediate retrieval?**

- A. Amazon S3
- B. Amazon Glacier
- C. Amazon EBS
- D. Amazon EC2 Instance Store

**✅ Answer: A. Amazon S3**

**Explanation:** S3 is durable (11 nines), low-cost, and objects are **immediately accessible**. Glacier is cheaper but retrieval takes minutes to hours. Instance Store is ephemeral (lost when instance stops).

**🔑 Keyword trick:** "Immediate retrieval + durable + low cost" → **S3**. The word "immediate" rules out Glacier.

---

### Q46
**Which of the following services is a fully managed AWS service that employees can use to access applications through a virtual interface?**

- A. Amazon EC2
- B. AWS Elastic Beanstalk
- C. Amazon AppStream 2.0
- D. AWS Lambda

**✅ Answer: C. Amazon AppStream 2.0**

**Explanation:** AppStream 2.0 streams desktop applications to users through a browser without local installation.

**🔑 Keyword trick:**
- "Stream individual apps to users via browser" → **AppStream 2.0**
- "Full virtual desktop" → **Amazon WorkSpaces**

---

### Q47
**A company wants to use Amazon EC2 instances to provide a static website to users all over the world with minimum latency. Which solution meets these requirements?**

- A. EC2 instances in a single Availability Zone
- B. EC2 instances across multiple AZs in the same Region
- C. Use Amazon CloudFront with the EC2 instances as the source
- D. EC2 instances in the same edge location and Region

**✅ Answer: C. Amazon CloudFront with EC2 as the origin**

**Explanation:** CloudFront caches content at globally distributed edge locations, serving users from the nearest point. EC2 serves as the origin; CloudFront handles global delivery.

**🔑 Keyword trick:** "Global users + minimize latency + static content" → **CloudFront**

---

### Q48
**Which of the following AWS services can be used to serve large amounts of online video content with the lowest possible latency?**

- A. AWS Storage Gateway
- B. Amazon S3
- C. Amazon EFS
- D. Amazon Glacier

**✅ Answer: B. Amazon S3**

**Explanation:** S3 is optimized for storing and serving large media files. In real-world use you'd pair S3 + CloudFront, but among these options S3 is the clear answer. Glacier has high retrieval latency.

---

### Q49
**Which component of the AWS global infrastructure does Amazon CloudFront use to speed up content delivery to users worldwide?**

- A. Amazon VPC
- B. Edge locations
- C. Local Zones
- D. AWS Outposts connections

**✅ Answer: B. Edge locations**

**Explanation:** CloudFront caches content at 400+ edge locations globally, serving users from the nearest location. Far more edge locations exist than Regions or AZs.

**🔑 AWS global infrastructure hierarchy:**
- **Data centers** → inside AZs
- **Availability Zones** → inside Regions
- **Regions** → geographic areas with multiple AZs
- **Edge locations** → separate, for CloudFront/Route 53

---

### Q50
**Which of the following components of the AWS Global Infrastructure consists of one or more discrete data centers interconnected through low latency links?**

- A. Availability Zone
- B. Edge location
- C. Region
- D. Private networking

**✅ Answer: A. Availability Zone**

**Explanation:** An AZ = one or more discrete data centers with redundant power, networking, and connectivity, linked with low latency within a Region.

**🔑 Definition:** "One or more discrete data centers" = **Availability Zone** every time.

---

### Q51
**A customer needs to run a MySQL database that easily scales. Which AWS service should they use?**

- A. Amazon Aurora
- B. Amazon Redshift
- C. Amazon DynamoDB
- D. Amazon ElastiCache

**✅ Answer: A. Amazon Aurora**

**Explanation:** Aurora is MySQL and PostgreSQL-compatible, scales automatically to 128TB, supports up to 15 read replicas, and delivers up to 5x MySQL performance.

**🔑 Keyword trick:** "MySQL/PostgreSQL compatible + auto-scaling + high performance" → **Aurora**

---

### Q52
**A company is running a web application on Amazon EC2 instances. The company wants the application's compute capacity to automatically adjust to meet customer demand. Which AWS service or capability should the company use?**

- A. Elastic Load Balancing
- B. AWS Auto Scaling
- C. Amazon CloudWatch
- D. AWS Lambda

**✅ Answer: B. AWS Auto Scaling (EC2 Auto Scaling)**

**Explanation:** Auto Scaling automatically adds or removes EC2 instances based on demand. ELB distributes traffic but doesn't add/remove instances. CloudWatch can *trigger* scaling but isn't the scaling service.

**🔑 Keyword trick:** "Automatically adjust compute capacity" → **Auto Scaling**

---

### Q53
**Which Amazon Route 53 routing policy can a company use to route traffic to multiple resources in specified proportions?**

- A. Weighted routing policy
- B. Multivalue answer routing policy
- C. Failover routing policy
- D. Latency routing policy

**✅ Answer: A. Weighted routing policy**

**Explanation:** Weighted routing assigns numerical weights to each resource, controlling what percentage of traffic goes where. Classic use case: blue/green deployments or gradual traffic shifting.

**🔑 Keyword trick:**
- "Specific percentages/proportions" → **Weighted routing**
- "Lowest latency for user" → **Latency routing**
- "Primary fails → secondary" → **Failover routing**

---

### Q54
**A company has a business-critical Amazon RDS for MySQL DB instance in a single Availability Zone. Which solution will improve availability?**

- A. Convert the DB instance into a multi-Region deployment
- B. Create an SQS queue in the same Region to manage writes
- C. Convert the DB instance into a Multi-AZ deployment
- D. Create an SQS queue in a different Region to manage writes

**✅ Answer: C. Convert to Multi-AZ deployment**

**Explanation:** Multi-AZ creates a standby replica in a different AZ with automatic failover if the primary fails.

**🔑 RDS availability vs performance:**
- **Multi-AZ** → high availability + automatic failover
- **Read Replicas** → improved read performance
- **Multi-Region** → disaster recovery

---

### Q55
**A company recently migrated to AWS and needs to determine whether its newly imported EC2 instances are the appropriate size and type. Which AWS service can provide this information?**

- A. AWS Auto Scaling
- B. AWS Control Tower
- C. AWS Trusted Advisor
- D. Amazon Forecast

**✅ Answer: C. AWS Trusted Advisor**

**Explanation:** Trusted Advisor checks your environment against best practices including rightsizing recommendations for over/under-provisioned EC2 instances.

**🔑 Note:** AWS Compute Optimizer is more specific to rightsizing — if it appears as an option, it may be the better answer. Among the options given, Trusted Advisor is correct.

---

### Q56
**Which AWS solution gives companies the ability to combine existing accounts into a centrally managed hierarchy?**

*(See Q14 — duplicate topic)*

**✅ Answer: AWS Organizations**

---

### Q57
**A company needs to apply temporary, limited-privilege credentials for authentication with other AWS APIs. Which AWS service should be used?**

- A. AWS IAM
- B. AWS STS
- C. Amazon Cognito
- D. AWS Secrets Manager

**✅ Answer: B. AWS Security Token Service (AWS STS)**

**Explanation:** STS issues short-lived credentials (access key + secret key + session token) that expire automatically. IAM manages long-term credentials; STS issues the temporary tokens when a role is assumed.

**🔑 Keyword trick:** "Temporary + limited-privilege credentials" → **AWS STS**

---

## DOMAIN 4 — Billing, Pricing, and Support (12%)

*Covers: pricing models, billing tools, support plans, cost optimization*

---

### Q58
**A company wants to track the combined AWS usage costs of all its linked accounts. How can this be accomplished?**

- A. Use AWS Trusted Advisor to generate summary reports
- B. Use AWS Organizations to generate consolidated billing reports
- C. Use AWS Budgets to set utilization targets
- D. Use AWS Control Tower dashboard for a cost summary

**✅ Answer: B. AWS Organizations — consolidated billing**

**Explanation:** Consolidated billing in AWS Organizations rolls all linked account costs into the management account for one combined bill and report.

---

### Q59
**Which AWS service or tool can be used to consolidate payments for a company with multiple AWS accounts?**

*(See Q41 — duplicate topic)*

**✅ Answer: AWS Organizations**

---

### Q60
**A company wants to set AWS spending targets and track costs against those targets. Which AWS tool should the company use?**

- A. AWS Cost Explorer
- B. AWS Budgets
- C. AWS Organizations
- D. Cost and Usage Report

**✅ Answer: B. AWS Budgets**

**Explanation:** Budgets lets you define spending thresholds and sends alerts when you approach or exceed them.

**🔑 Keyword trick:**
- "Set targets + alerts" → **AWS Budgets**
- "Analyze/visualize spending" → **Cost Explorer**
- "Raw billing data export" → **Cost and Usage Report**

---

### Q61
**A company is running applications on EC2 instances in the same AWS account for several different projects. The company wants to track infrastructure costs for each project separately with the least possible impact and no additional cost. What should the company do?**

- A. Use a different EC2 instance type for each project
- B. Publish project-specific custom CloudWatch metrics
- C. Deploy EC2 instances for each project in a separate AWS account
- D. Use cost allocation tags with values specific to each project

**✅ Answer: D. Use cost allocation tags**

**Explanation:** Tags are just metadata labels — zero infrastructure change, zero extra cost. Separate accounts would require migrating existing infrastructure (high impact).

**🔑 Keyword trick:** "Track costs per project + minimal change + no cost" → **Cost Allocation Tags**

---

### Q62
**A company has two AWS accounts in AWS Organizations. Account A has purchased 5 EC2 Standard Reserved Instances and has 4 EC2 instances running. Account B has not purchased any RIs and has 4 EC2 instances running. Which statement is true regarding pricing?**

- A. All eight instances will be charged as regular instances
- B. Four instances will be charged as RIs, and four as regular
- C. Five instances will be charged as RIs, and three as regular
- D. All eight instances will be charged as RIs

**✅ Answer: C. Five instances charged as RIs, three as regular**

**Explanation:** With consolidated billing, **RI benefits are shared across all accounts** in the organization. Account A has 5 RIs but only 4 instances → the unused 5th RI floats to Account B → covers 1 of Account B's 4 instances. Result: 5 covered by RIs, 3 On-Demand.

**🔑 Key insight:** Unused RI capacity automatically flows across accounts in an Organization to maximize utilization.

---

### Q63
**Which of the following is a benefit of using an AWS managed service?**

- A. Reduced operational overhead for the company's IT staff
- B. Increased fixed costs that can be predicted by a finance team
- C. Removal of the need to have a backup strategy
- D. Removal of the need to follow compliance standards

**✅ Answer: A. Reduced operational overhead**

**Explanation:** AWS handles patching, scaling, and maintenance. This frees IT staff from undifferentiated heavy lifting. AWS shifts costs from fixed (CapEx) to variable (OpEx) — not increase them. Customers still own backup strategy and compliance.

---

## 📌 QUICK REFERENCE — WELL-ARCHITECTED FRAMEWORK

| Pillar | Key Design Principles |
|---|---|
| **Operational Excellence** | Operations as code, small reversible changes, anticipate failure, learn from failures |
| **Security** | Implement strong identity, enable traceability, apply security at all layers, protect data |
| **Reliability** | Automatically recover from failure, test recovery, scale horizontally, stop guessing capacity |
| **Performance Efficiency** | Democratize advanced tech, go global in minutes, use serverless, experiment often |
| **Cost Optimization** | Adopt consumption model, measure efficiency, stop spending on undifferentiated heavy lifting |
| **Sustainability** | Understand your impact, set sustainability goals, maximize utilization |

---

## 📌 QUICK REFERENCE — SHARED RESPONSIBILITY MODEL

| AWS Responsible For | Customer Responsible For |
|---|---|
| Physical data centers | IAM users, roles, policies |
| Network infrastructure | Data encryption (at rest + in transit) |
| Hardware maintenance | Application-level security |
| Hypervisor | OS patching on EC2 |
| Managed service patching (RDS, DynamoDB) | Security group configuration |
| Global infrastructure | Credential management |

---

## 📌 QUICK REFERENCE — EC2 PRICING MODELS

| Model | Best For | Commitment |
|---|---|---|
| **On-Demand** | Default, unpredictable workloads | None |
| **Reserved** | Steady-state, predictable workloads | 1–3 years |
| **Spot** | Fault tolerant, stateless, flexible timing | None (can be interrupted) |
| **Savings Plans** | Flexible commitment across services | 1–3 years (hourly spend) |
| **Dedicated Hosts** | Compliance, licensing requirements | On-Demand or Reserved |

---

*Last updated: Mock 1 — June 2026*
*Questions will be added after each mock exam.*
