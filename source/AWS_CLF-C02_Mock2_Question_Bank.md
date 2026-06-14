# AWS Cloud Practitioner (CLF-C02) — Mock 2 Question Bank

> All questions from Mock 2, organized by exam domain with answers, explanations, and keyword tricks.

---

## 🔑 MOCK 2 KEYWORD ADDITIONS

| Keyword / Phrase | Always Think |
|---|---|
| **SQL injection / XSS / HTTP attacks** | AWS WAF |
| **DDoS attacks** | AWS Shield |
| **Lower costs from aggregate/high purchase volumes** | Economies of scale |
| **Analyze instance performance + cost savings** | Rightsizing |
| **Store source code / version control** | AWS CodeCommit |
| **Full control of OS / patch management** | Amazon EC2 |
| **Compare costs before deployment** | AWS Pricing Calculator |
| **Exabytes + SQL + data warehouse + data lake** | Amazon Redshift Spectrum |
| **Serverless + connect multiple data sources + no code** | Amazon EventBridge |
| **Store database credentials + secure** | AWS Secrets Manager |
| **Temporary + federated credentials** | AWS STS |
| **Orchestrate Lambda functions + workflow** | AWS Step Functions |
| **Portfolio of approved IT services** | AWS Service Catalog |
| **Dedicated private connection + colocation** | AWS Direct Connect |
| **Fast setup + secure + on-premises to AWS** | AWS Site-to-Site VPN |
| **Managed + network protection + across VPCs** | AWS Network Firewall |
| **URL path routing + load balancer** | Application Load Balancer |
| **TCP/UDP + extreme performance + load balancer** | Network Load Balancer |
| **IaC + programming languages (Python, TypeScript)** | AWS CDK |
| **IaC + JSON/YAML templates** | AWS CloudFormation |
| **Repeatable infrastructure + multiple environments** | AWS CloudFormation |
| **BI dashboards + ML insights** | Amazon QuickSight |
| **Enterprise search + ML-powered** | Amazon Kendra |
| **In-memory caching** | Amazon ElastiCache |
| **Serverless + SQL + query S3 directly** | Amazon Athena |
| **Carbon emissions + sustainability tracking** | AWS Customer Carbon Footprint Tool |
| **CAF perspectives** | Business, People, Governance, Platform, Security, Operations |
| **Centralize operational data + automate EC2 tasks** | AWS Systems Manager |
| **Physical isolation + dedicated server** | Dedicated Hosts |
| **Specific AZ + reserve capacity** | Zonal Reserved Instances |
| **Region-wide discount + no capacity reservation** | Regional Reserved Instances |
| **Data residency + specific country** | AWS Regions |
| **Compliance reports + PCI DSS / SOC / ISO** | AWS Artifact |
| **Third-party software + buy/deploy on AWS** | AWS Marketplace |
| **Full virtual desktop** | Amazon WorkSpaces |
| **Stream individual applications** | Amazon AppStream 2.0 |
| **Specific customer access to S3 subset** | S3 Access Points |
| **Steady-state + long-term + known config** | Reserved Instances |
| **Control Tower + how it creates resources** | AWS CloudFormation |
| **Global services** | CloudFront, Route 53, IAM, Organizations |
| **Public subnet** | Internet Gateway + Route Table |
| **Private subnet + outbound internet** | NAT Gateway |
| **Aurora database engines** | MySQL + PostgreSQL only |
| **Forecast future spending** | Cost Explorer |
| **Automated actions + cost threshold** | AWS Budgets Actions |
| **Subnet + control traffic** | Network ACLs |
| **Instance level + control traffic** | Security Groups |
| **Monitor traffic (no blocking)** | VPC Flow Logs |

---

## DOMAIN 1 — Cloud Concepts (24%)

---

### Q1
**A company wants to build an application for a new line of business. According to the AWS Well-Architected Framework, what design principles should be implemented?**

- A. Consolidate multiple AWS accounts into a single account
- B. Design elasticity into the AWS Cloud design
- C. Decouple the AWS Cloud architecture to break up monolithic deployments
- D. B & C

**✅ Answer: D. B & C**

**Explanation:** Both elasticity and decoupling (loose coupling) are core Well-Architected design principles. Consolidating into a single account is the **opposite** of best practice — AWS recommends multi-account strategies for better security, isolation, and governance.

**🔑 Keyword trick:** "Consolidate to single account" → **always wrong**. Multi-account = best practice.

---

### Q2
**Which cloud computing benefit does AWS demonstrate with its ability to offer lower variable costs as a result of high purchase volumes?**

- A. Pay-as-you-go pricing
- B. High availability
- C. Global reach
- D. Economies of scale

**✅ Answer: D. Economies of scale**

**Explanation:** AWS aggregates usage from hundreds of thousands of customers, driving down costs and passing the savings on. This is the textbook definition of economies of scale.

**🔑 Keyword trick:** "Lower costs due to high purchase volumes / aggregate usage" → **Economies of scale**

The 6 advantages of cloud computing:
1. Trade CapEx for OpEx
2. Benefit from massive **economies of scale**
3. Stop guessing capacity
4. Increase speed and agility
5. Stop spending on undifferentiated heavy lifting
6. Go global in minutes

---

### Q3
**A cloud practitioner is analyzing Amazon EC2 instance performance and usage to provide recommendations for potential cost savings. Which cloud concept does this analysis demonstrate?**

- A. Auto scaling
- B. Rightsizing
- C. Load balancing
- D. High availability

**✅ Answer: B. Rightsizing**

**Explanation:** Rightsizing is the process of matching instance types and sizes to actual workload requirements to reduce costs. AWS Trusted Advisor and AWS Compute Optimizer are the services that perform rightsizing analysis.

**🔑 Keyword trick:** "Analyze instance performance + cost savings recommendations" → **Rightsizing**

---

### Q4
**Which benefit of the AWS Cloud helps companies achieve lower usage costs because of the aggregate usage of all AWS users?**

- A. No need to guess capacity
- B. Ability to go global in minutes
- C. Economies of scale
- D. Increased speed and agility

**✅ Answer: C. Economies of scale**

**Explanation:** Same concept as Q2 — "aggregate usage of all AWS users" driving lower costs = economies of scale.

**🔑 Keyword trick:** "Aggregate usage of all AWS users + lower costs" → **Economies of scale**

---

### Q5
**A company runs an application in the AWS Cloud. The levels of traffic vary throughout the week. The company wants to increase the reliability at all times, even during high traffic. Which combination of steps will meet this requirement?**

- A. Test recovery procedures
- B. Purchase instances weekly based on the previous week's high traffic
- C. Handle software failures automatically
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** Testing recovery procedures and handling software failures automatically are both Reliability pillar principles. Manual weekly capacity purchasing is the opposite of cloud best practice — elasticity should handle traffic spikes automatically.

**🔑 Keyword trick:** "Manual capacity planning" → **always wrong** in a cloud context.

---

### Q6
**A batch workload takes 5 hours to finish on an Amazon EC2 instance. The amount of data to be processed doubles monthly and the processing time is proportional. What is the best cloud architecture to address this consistently growing demand?**

- A. Run the application on a bigger EC2 instance size
- B. Switch to an EC2 instance family that better matches batch requirements
- C. Distribute the application across multiple EC2 instances and run the workload in parallel
- D. Run the application on a bare metal EC2 instance

**✅ Answer: C. Distribute across multiple EC2 instances and run in parallel**

**Explanation:** Scaling vertically (bigger instance) hits limits fast. Running in parallel across multiple instances scales horizontally without bound — the cloud principle of "scale out" vs "scale up."

**🔑 Keyword trick:** "Consistently growing demand + proportional processing" → **horizontal scaling / parallel processing**

---

### Q7
**Which of the following is a benefit of operating in the AWS Cloud?**

- A. The ability to migrate on-premises network devices to the AWS Cloud
- B. The ability to expand compute, storage, and memory when needed
- C. The ability to host custom hardware in the AWS Cloud
- D. The ability to customize the underlying hypervisor layer for Amazon EC2

**✅ Answer: B. The ability to expand compute, storage, and memory when needed**

**Explanation:** Elasticity and on-demand scalability is a fundamental cloud benefit. Customers cannot migrate physical network devices to AWS, host custom hardware, or access/customize the hypervisor layer — AWS manages all physical infrastructure.

**🔑 Keyword trick:** "Access/customize AWS physical infrastructure or hypervisor" → **always wrong**

---

### Q8
**How does AWS Cloud computing help businesses reduce costs?**

- A. AWS charges the same prices for services in every AWS Region
- B. AWS enables capacity to be adjusted on demand
- C. AWS eliminates many of the costs of building and maintaining on-premises data centers
- D. B & C

**✅ Answer: D. B & C**

**Explanation:** Both on-demand capacity adjustment and eliminating data center costs reduce expenses. AWS does NOT charge the same prices across all Regions — pricing varies by Region based on local infrastructure costs, taxes, and energy.

**🔑 Keyword trick:** "Same price in every Region" → **always wrong**

---

## DOMAIN 2 — Security and Compliance (30%)

---

### Q9
**An application is receiving SQL injection attacks from multiple external resources. Which AWS service or feature can help automate mitigation against these attacks?**

- A. AWS WAF
- B. Security groups
- C. Elastic Load Balancer
- D. Network ACL

**✅ Answer: A. AWS WAF**

**Explanation:** WAF operates at Layer 7 (HTTP/HTTPS) and specifically detects and blocks SQL injection and XSS attacks. Security groups and NACLs operate at Layer 4 (IP/port) and cannot inspect HTTP content. ELB distributes traffic with no attack filtering.

**🔑 Keyword trick:** "SQL injection + XSS + HTTP attacks" → **AWS WAF**

---

### Q10
**A company website is experiencing DDoS attacks. Which AWS service can help protect the company website against these attacks?**

- A. AWS Resource Access Manager
- B. AWS Amplify
- C. AWS Shield
- D. Amazon GuardDuty

**✅ Answer: C. AWS Shield**

**Explanation:** AWS Shield is purpose-built for DDoS protection. Shield Standard is free for all customers; Shield Advanced provides enhanced protection with a 24/7 DDoS response team.

**🔑 Keyword trick:**
- "DDoS attacks" → **AWS Shield**
- "HTTP/SQL injection/XSS" → **AWS WAF**
- "Threat detection + log analysis" → **GuardDuty**

---

### Q11
**A company has identified a high-risk network security issue. The company needs a managed solution to deploy essential network protections for all of its VPCs. Which AWS service meets these requirements?**

- A. Security groups
- B. Network ACLs
- C. AWS Network Firewall
- D. Amazon VPC Network Access Analyzer

**✅ Answer: C. AWS Network Firewall**

**Explanation:** AWS Network Firewall is a managed, scalable firewall that provides advanced network protections across multiple VPCs centrally. Security groups are instance-level, NACLs are subnet-level, and Network Access Analyzer analyzes paths without blocking traffic.

**🔑 Keyword trick:** "Managed + advanced network protection + across multiple VPCs" → **AWS Network Firewall**

Key distinction:
- **Security Groups** → instance level, stateful
- **Network ACLs** → subnet level, stateless
- **AWS Network Firewall** → VPC level, managed, advanced filtering

---

### Q12
**In which of the following AWS services should database credentials be stored for maximum security?**

- A. AWS Identity and Access Management (IAM)
- B. AWS Secrets Manager
- C. Amazon S3
- D. AWS Key Management Service (AWS KMS)

**✅ Answer: B. AWS Secrets Manager**

**Explanation:** Secrets Manager is purpose-built for storing, rotating, and retrieving credentials and API keys securely. IAM manages access permissions, not credential storage. S3 is a security anti-pattern for credentials. KMS manages encryption keys (Secrets Manager uses KMS to encrypt secrets, but KMS doesn't store credentials itself).

**🔑 Keyword trick:** "Store database credentials / API keys / secrets" → **AWS Secrets Manager**

---

### Q13
**Which of the following is entirely the responsibility of AWS, according to the AWS shared responsibility model?**

- A. Security awareness and training
- B. Development of an IAM password policy
- C. Patching of the guest operating system
- D. Physical and environmental controls

**✅ Answer: D. Physical and environmental controls**

**Explanation:** Physical infrastructure (data centers, hardware, environmental controls like power, cooling, physical security) is 100% AWS's domain. The word "entirely" rules out anything shared — physical/environmental controls have zero customer involvement.

**🔑 Keyword trick:** "Physical + environmental + data center controls" → **always AWS**

---

### Q14
**In the AWS shared responsibility model, which task is the responsibility of AWS?**

- A. Patch an Amazon EC2 instance operating system
- B. Configure a security group
- C. Monitor the health of an Availability Zone
- D. Manage access to the data in an Amazon S3 bucket

**✅ Answer: C. Monitor the health of an Availability Zone**

**Explanation:** AZs are physical infrastructure owned by AWS — monitoring and maintaining their health is entirely AWS's responsibility. EC2 OS patching, security group configuration, and S3 access management are all customer responsibilities.

**🔑 Shared Responsibility trick:** "Health/availability/maintenance of AWS infrastructure" → **AWS**

---

### Q15
**A company uses Amazon Aurora as its database service. The company wants to encrypt its databases and database backups. Which party manages the encryption of the database clusters and database snapshots?**

- A. AWS
- B. The company
- C. AWS Marketplace partners
- D. Third-party partners

**✅ Answer: B. The company**

**Explanation:** Aurora encryption is opt-in — the customer enables it and manages the KMS keys. AWS provides the encryption capability but the customer makes the decision to enable it and manages the keys used.

**🔑 Shared Responsibility trick:**
- "Who provides encryption capability?" → **AWS**
- "Who enables/manages encryption of their data?" → **Customer**

---

### Q16
**A company needs to securely store important credentials that an application uses to connect users to a database. Which AWS service can meet this requirement with the MINIMAL amount of operational overhead?**

- A. AWS Key Management Service (AWS KMS)
- B. AWS Config
- C. AWS Secrets Manager
- D. Amazon GuardDuty

**✅ Answer: C. AWS Secrets Manager**

**Explanation:** Secrets Manager stores, rotates, and retrieves credentials automatically with zero infrastructure to manage. KMS manages encryption keys not credentials. Config tracks resource configurations. GuardDuty is threat detection.

**🔑 Keyword trick:** "Store credentials + minimal overhead" → **AWS Secrets Manager**

---

### Q17
**A company runs an ecommerce website on AWS. External auditors requested proof that AWS services are compliant with PCI DSS. Which AWS service will provide this information?**

- A. AWS Certificate Manager (ACM)
- B. AWS Artifact
- C. AWS License Manager
- D. AWS CloudTrail

**✅ Answer: B. AWS Artifact**

**Explanation:** AWS Artifact is the self-service portal for accessing AWS compliance reports, certifications, and agreements including PCI DSS, SOC, and ISO. CloudTrail logs your own API calls; it doesn't provide AWS's compliance certifications.

**🔑 Keyword trick:** "Compliance reports + certifications + PCI DSS / SOC / ISO" → **AWS Artifact**

---

### Q18
**A developer needs to maintain a development environment infrastructure and a production environment infrastructure in a repeatable fashion. Which AWS service should the developer use?**

- A. AWS Ground Station
- B. AWS Shield
- C. AWS IoT Device Defender
- D. AWS CloudFormation

**✅ Answer: D. AWS CloudFormation**

**Explanation:** CloudFormation templates define infrastructure as code, allowing identical dev and prod environments to be deployed consistently from the same template, eliminating configuration drift.

**🔑 Keyword trick:** "Repeatable infrastructure + multiple environments + IaC" → **CloudFormation**

---

### Q19
**A developer is writing a program that must switch between multiple IAM roles. Which AWS services or features can the program use?**

- A. AWS CLI
- B. AWS Security Token Service (AWS STS) API
- C. IAM inline policies
- D. A & B

**✅ Answer: D. A & B**

**Explanation:** CLI calls `aws sts assume-role` and STS issues the temporary credentials. IAM inline policies define permissions but don't switch roles or issue credentials. Flow: CLI/SDK → STS AssumeRole → temporary credentials → act as new role.

**🔑 Keyword trick:** "Switch between IAM roles programmatically" → **STS** (engine) + **CLI** (tool that calls it)

---

### Q20
**Which AWS service is used to temporarily provide federated security credentials to access AWS resources?**

- A. Amazon GuardDuty
- B. AWS STS
- C. AWS Secrets Manager
- D. AWS Certificate Manager

**✅ Answer: B. AWS STS**

**Explanation:** STS issues short-lived temporary credentials for federated users (external identity providers like Active Directory, Google) to access AWS resources.

**🔑 Keyword trick:** "Temporary + federated credentials + assume role" → **AWS STS** every time

---

### Q21
**A company needs to use standard SQL to query and combine exabytes of structured and semi-structured data across a data warehouse, operational database, and data lake. Which AWS service meets these requirements?**

- A. Amazon DynamoDB
- B. Amazon Aurora
- C. Amazon Athena
- D. Amazon Redshift

**✅ Answer: D. Amazon Redshift**

**Explanation:** Amazon Redshift Spectrum allows querying data across Redshift data warehouse, S3 data lake, and operational databases using standard SQL at exabyte scale. Athena queries S3 only. Aurora is a relational database, not cross-source analytics. DynamoDB is NoSQL.

**🔑 Keyword trick:** "Exabytes + SQL + data warehouse + data lake + combine sources" → **Redshift**

---

### Q22
**A retail company wants to ensure it is protected from SQL injection attacks. The website uses an ALB to distribute traffic to multiple EC2 instances. Which AWS service can create a custom rule that blocks SQL injection attacks?**

- A. Security groups
- B. AWS WAF
- C. Network ACLs
- D. AWS Shield

**✅ Answer: B. AWS WAF**

**Explanation:** WAF integrates directly with ALB to inspect and filter HTTP traffic before it reaches EC2 instances. Security groups and NACLs operate at Layer 4 and cannot inspect HTTP content.

**🔑 Keyword trick:** "SQL injection + custom rules + ALB" → **AWS WAF**

WAF can be attached to: ALB, CloudFront, API Gateway, AppSync — all Layer 7 entry points.

---

### Q23
**A company has set up a VPC and created a subnet. The company wants to make the subnet public. Which AWS features should the company use?**

- A. Amazon VPC internet gateway
- B. Amazon VPC NAT gateway
- C. Amazon VPC route tables
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** Both are required: Internet Gateway provides the actual internet connection, Route Tables must have a route pointing `0.0.0.0/0` to the internet gateway. NAT Gateway does the opposite — allows private subnets to initiate outbound connections while remaining unreachable from the internet.

**🔑 Keyword trick:**
- "Public subnet" → **Internet Gateway + Route Table**
- "Private subnet + outbound internet only" → **NAT Gateway**

---

### Q24
**Which AWS service or feature is associated with a subnet in a VPC and is used to control inbound and outbound traffic?**

- A. Amazon Inspector
- B. Network ACLs
- C. AWS Shield
- D. VPC Flow Logs

**✅ Answer: B. Network ACLs**

**Explanation:** Network ACLs are associated with subnets and filter inbound and outbound traffic. VPC Flow Logs captures traffic information for monitoring but cannot block traffic. Inspector scans for vulnerabilities. Shield is DDoS protection.

**🔑 Keyword trick:** "Associated with a subnet + control traffic" → **Network ACLs**

---

## DOMAIN 3 — Cloud Technology and Services (34%)

---

### Q25
**A company needs to store source code that must be accessible over the internet. Which AWS service should the company use?**

- A. AWS CodeDeploy
- B. AWS CodeStar
- C. AWS CodeCommit
- D. Amazon CodeGuru

**✅ Answer: C. AWS CodeCommit**

**Explanation:** CodeCommit is AWS's managed Git-based source control repository accessible over HTTPS/SSH. CodeDeploy automates deployments. CodeStar is a project management tool. CodeGuru is ML-powered code review.

**🔑 Keyword trick:** "Store source code + version control + repository" → **CodeCommit** (AWS's GitHub equivalent)

⚠️ Note: AWS announced CodeCommit is being discontinued (no new customers as of July 2024). May still appear on CLF-C02 exam.

---

### Q26
**A company is migrating its workloads to AWS. The company must retain full control of patch management for the guest operating systems. Which AWS service should the company use?**

- A. Amazon DynamoDB
- B. Amazon EC2
- C. AWS Lambda
- D. Amazon RDS

**✅ Answer: B. Amazon EC2**

**Explanation:** EC2 gives full access to the guest OS — you are responsible for and have full control over patching. DynamoDB, Lambda, and RDS are all managed services where AWS handles the OS layer.

**🔑 Shared Responsibility trick:** "Full control of OS / patch management" → **EC2** is the only option where customers manage the guest OS.

---

### Q27
**A company is building a serverless architecture that connects application data from multiple data sources. The company needs a solution that does not require additional code. Which AWS service meets these requirements?**

- A. AWS Lambda
- B. Amazon SQS
- C. Amazon CloudWatch
- D. Amazon EventBridge

**✅ Answer: D. Amazon EventBridge**

**Explanation:** EventBridge is a serverless event bus that connects applications and data sources using rules, requiring no custom code to route events. Lambda requires writing integration code. SQS requires code to produce/consume messages. CloudWatch is monitoring, not data integration.

**🔑 Keyword trick:** "Connect multiple data sources + no additional code + serverless" → **Amazon EventBridge**

---

### Q28
**A company needs to use a serverless interactive query service to analyze data in Amazon S3. The query service must support standard SQL. Which AWS service will meet these requirements?**

- A. Amazon Redshift
- B. AWS Glue
- C. Amazon Athena
- D. Amazon Kinesis Data Streams

**✅ Answer: C. Amazon Athena**

**Explanation:** Athena is serverless, queries S3 directly with SQL, and you pay per query with no infrastructure to manage. Redshift requires a provisioned cluster. Glue is ETL. Kinesis is real-time streaming.

**🔑 Keyword trick:** "Serverless + SQL + query S3 data directly" → **Amazon Athena**

Key distinction:
- **Athena** → serverless, queries S3 directly, pay per query
- **Redshift** → data warehouse, data loaded into cluster, complex analytics at scale
- **Glue** → ETL, transforms and moves data

---

### Q29
**Which AWS service gives users the ability to build interactive business intelligence dashboards that include machine learning insights?**

- A. Amazon Athena
- B. Amazon Kendra
- C. Amazon QuickSight
- D. Amazon Redshift

**✅ Answer: C. Amazon QuickSight**

**Explanation:** QuickSight is AWS's managed BI service that creates interactive dashboards and includes ML-powered insights like anomaly detection and forecasting. Athena queries data. Kendra is enterprise search. Redshift stores and queries data — it feeds into QuickSight but doesn't build dashboards.

**🔑 Keyword trick:** "BI dashboards + visualizations + ML insights" → **QuickSight** (AWS's Tableau/Power BI equivalent)

---

### Q30
**Which AWS service provides a highly accurate and easy-to-use enterprise search service powered by machine learning?**

- A. Amazon Kendra
- B. Amazon SageMaker
- C. Amazon Augmented AI (Amazon A2I)
- D. Amazon Polly

**✅ Answer: A. Amazon Kendra**

**Explanation:** Kendra is AWS's intelligent ML-powered enterprise search service that understands natural language queries. SageMaker builds/trains/deploys ML models. A2I adds human review to ML predictions. Polly converts text to speech.

**🔑 ML service cheat sheet:**
- **Kendra** → enterprise search
- **SageMaker** → build/train/deploy ML models
- **Rekognition** → image/video analysis
- **Comprehend** → NLP
- **Polly** → text to speech
- **Transcribe** → speech to text
- **Translate** → language translation
- **Forecast** → time-series forecasting
- **Personalize** → recommendations

---

### Q31
**Which AWS database service provides in-memory data storage?**

- A. Amazon DynamoDB
- B. Amazon ElastiCache
- C. Amazon RDS
- D. Amazon Timestream

**✅ Answer: B. Amazon ElastiCache**

**Explanation:** ElastiCache is AWS's managed in-memory caching service supporting Redis and Memcached. DynamoDB and RDS are disk-based. Timestream is a time-series database.

**🔑 Keyword trick:** "In-memory + caching" → **ElastiCache**

Note: DynamoDB Accelerator (DAX) is also in-memory but specifically for DynamoDB. For general in-memory storage → ElastiCache.

---

### Q32
**Which service provides a virtually unlimited amount of online highly durable object storage?**

- A. Amazon Redshift
- B. Amazon Elastic File System (Amazon EFS)
- C. Amazon Elastic Container Service (Amazon ECS)
- D. Amazon S3

**✅ Answer: D. Amazon S3**

**Explanation:** S3 = unlimited + highly durable (11 nines / 99.999999999%) + object storage. Redshift is a data warehouse. EFS is a network file system. ECS is container orchestration.

**🔑 Keyword trick:** "Unlimited + durable + object storage" → **S3** every time

---

### Q33
**Which AWS service allows users to model and provision AWS resources using common programming languages?**

- A. AWS CloudFormation
- B. AWS CodePipeline
- C. AWS Cloud Development Kit (AWS CDK)
- D. AWS Systems Manager

**✅ Answer: C. AWS CDK**

**Explanation:** CDK lets you define infrastructure using Python, TypeScript, Java, C#, and Go, then synthesizes it into CloudFormation templates. CloudFormation uses JSON/YAML templates. CodePipeline is CI/CD. Systems Manager is operational management.

**🔑 Keyword trick:**
- "IaC + JSON/YAML templates" → **CloudFormation**
- "IaC + programming languages (Python, TypeScript, Java)" → **AWS CDK**

---

### Q34
**Which AWS service is designed to help users orchestrate a workflow process for a set of AWS Lambda functions?**

- A. Amazon DynamoDB
- B. AWS CodePipeline
- C. AWS Batch
- D. AWS Step Functions

**✅ Answer: D. AWS Step Functions**

**Explanation:** Step Functions is a serverless workflow orchestration service that coordinates multiple Lambda functions into visual state machines with sequences, parallel branches, conditions, and retries.

**🔑 Keyword trick:** "Orchestrate + workflow + Lambda functions + state machine" → **AWS Step Functions**

- **Lambda** → runs a single function
- **Step Functions** → coordinates multiple Lambda functions

---

### Q35
**A company needs to create and manage a portfolio of IT workloads that the company approves for use on AWS. Which AWS service provides this functionality?**

- A. AWS Config
- B. AWS Service Catalog
- C. AWS Systems Manager
- D. AWS CloudFormation

**✅ Answer: B. AWS Service Catalog**

**Explanation:** Service Catalog lets organizations create and manage catalogs of approved IT services, ensuring users can only deploy pre-approved, compliant resources. Think of it as an internal AWS marketplace for enterprise governance.

**🔑 Keyword trick:** "Portfolio of approved IT services + governance" → **AWS Service Catalog**

---

### Q36
**A company needs to set up a secure network connection from on premises to the AWS Cloud within 1 week. Which solution will meet these requirements?**

- A. AWS Direct Connect
- B. Amazon VPC
- C. AWS Site-to-Site VPN
- D. Edge location

**✅ Answer: C. AWS Site-to-Site VPN**

**Explanation:** Site-to-Site VPN can be set up in hours to days over existing internet infrastructure. Direct Connect requires physical infrastructure provisioning taking weeks to months — fails the 1-week requirement.

**🔑 Keyword trick:**
- "Fast setup + secure + on-premises to AWS" → **Site-to-Site VPN**
- "Dedicated private connection + high bandwidth + weeks to provision" → **Direct Connect**

Time constraint = deciding factor. Urgency → VPN wins.

---

### Q37
**A user needs a dedicated private connection between a colocation facility and a VPC. Which AWS service should the user choose?**

- A. AWS VPN
- B. AWS PrivateLink
- C. AWS Direct Connect
- D. AWS Client VPN

**✅ Answer: C. AWS Direct Connect**

**Explanation:** Direct Connect provides a physical dedicated connection from colocation facilities bypassing the public internet. VPN uses the shared public internet (encrypted but not dedicated). PrivateLink is for private connectivity within AWS. Client VPN is for individual user remote access.

**🔑 Keyword trick:** "Dedicated + private + colocation" → **Direct Connect**

The word "dedicated" is the differentiator — VPN = shared internet, Direct Connect = physical dedicated line.

---

### Q38
**A company needs to monitor compute usage and receive an email notification every time an Amazon EC2 instance starts or stops. Which AWS service should the company use?**

- A. Amazon EventBridge
- B. Amazon WorkMail
- C. Amazon Simple Email Service (Amazon SES)
- D. AWS Trusted Advisor

**✅ Answer: A. Amazon EventBridge**

**Explanation:** EventBridge detects EC2 state change events and triggers actions automatically. Full architecture: EC2 state change → EventBridge rule → SNS topic → email notification. SES sends emails but doesn't detect AWS events. WorkMail is a business email service. Trusted Advisor gives best practice recommendations.

**🔑 Keyword trick:** "Every time an event happens + trigger action" → **Amazon EventBridge**

---

### Q39
**A company wants to reduce the physical compute footprint that developers use to run code. Which service would meet that need by enabling serverless architectures?**

- A. Amazon EC2
- B. AWS Lambda
- C. Amazon DynamoDB
- D. AWS CodeCommit

**✅ Answer: B. AWS Lambda**

**Explanation:** Lambda is the core serverless compute service — no servers to manage, no infrastructure to provision, just run code. EC2 still requires managing instances (opposite of reducing compute footprint). DynamoDB is a database. CodeCommit is source control.

**🔑 Keyword trick:** "Serverless + run code + no servers to manage" → **AWS Lambda**

---

### Q40
**A company needs to centralize its operational data and automate tasks across all of its Amazon EC2 instances. Which AWS service can the company use?**

- A. AWS Trusted Advisor
- B. AWS Systems Manager
- C. AWS CodeDeploy
- D. AWS Elastic Beanstalk

**✅ Answer: B. AWS Systems Manager**

**Explanation:** Systems Manager provides a unified interface to view operational data and automate tasks across AWS infrastructure at scale. Key capabilities: Run Command, Patch Manager, Parameter Store, Session Manager.

**🔑 Keyword trick:** "Centralize operational data + automate tasks across EC2 instances" → **AWS Systems Manager**

---

### Q41
**An application is running on multiple Amazon EC2 instances. The company wants to make the application highly available by configuring a load balancer with requests forwarded based on URL paths. Which AWS load balancer will meet these requirements with the LEAST amount of effort?**

- A. Network Load Balancer
- B. Application Load Balancer
- C. AWS OpsWorks Load Balancer
- D. Custom Load Balancer on Amazon EC2

**✅ Answer: B. Application Load Balancer**

**Explanation:** ALB operates at Layer 7 (HTTP/HTTPS) and supports path-based routing, directing requests to different target groups based on URL path (e.g., /api vs /images). NLB operates at Layer 4 with no URL path routing. Custom load balancer requires significant effort — always prefer managed AWS services.

**🔑 Keyword trick:**
- "URL path routing / HTTP routing" → **Application Load Balancer (ALB)**
- "TCP/UDP / extreme performance / static IP" → **Network Load Balancer (NLB)**

---

### Q42
**Which AWS service can a company use to control permissions to AWS services in the cloud?**

- A. AWS Lambda
- B. Amazon Elastic Container Service (Amazon ECS)
- C. AWS Identity and Access Management (IAM)
- D. Amazon EC2

**✅ Answer: C. AWS Identity and Access Management (IAM)**

**Explanation:** IAM controls who can access what in AWS through users, roles, groups, and policies. Lambda, ECS, and EC2 are compute services, not access control.

**🔑 Keyword trick:** "Control permissions + access to AWS services" → **IAM** every time

---

### Q43
**A company provides a SaaS application. A new customer's data needs to be hosted in a specific country. Which AWS service or infrastructure component should be used?**

- A. AWS Shield
- B. Amazon S3 Object Lock
- C. AWS Regions
- D. Placement groups

**✅ Answer: C. AWS Regions**

**Explanation:** AWS Regions are geographically isolated locations. Data stored in a Region stays in that Region unless explicitly moved — ensuring data residency and sovereignty compliance.

**🔑 Keyword trick:** "Data residency + specific country + regulatory compliance" → **AWS Regions**

---

### Q44
**Which AWS services are delivered globally instead of regionally?**

- A. Amazon EC2
- B. Amazon CloudFront
- C. Amazon Route 53
- D. B & C

**✅ Answer: D. B & C**

**Explanation:** CloudFront and Route 53 are global services not tied to a specific Region. EC2 instances are launched in a specific Region and AZ.

**🔑 Global vs Regional:**

| Global | Regional |
|---|---|
| Amazon CloudFront | Amazon EC2 |
| Amazon Route 53 | Amazon S3 (data stays in Region) |
| AWS IAM | Amazon RDS |
| AWS Organizations | Amazon VPC |
| AWS WAF (on CloudFront) | Amazon EBS |

---

### Q45
**A company's user base needs to remotely access virtual desktop computers from the internet. Which AWS service provides this functionality?**

- A. Amazon Connect
- B. Amazon Cognito
- C. Amazon WorkSpaces
- D. Amazon AppStream 2.0

**✅ Answer: C. Amazon WorkSpaces**

**Explanation:** WorkSpaces provides full virtual cloud desktops for remote access. AppStream 2.0 streams individual applications, not full desktops. Connect is a contact center. Cognito is user authentication.

**🔑 Keyword trick:**
- "Full virtual desktop" → **Amazon WorkSpaces**
- "Stream individual applications" → **Amazon AppStream 2.0**

---

### Q46
**Which AWS database engines does Amazon Aurora support?**

- A. PostgreSQL
- B. Microsoft SQL Server
- C. MySQL
- D. A & C

**✅ Answer: D. A & C (MySQL + PostgreSQL)**

**Explanation:** Aurora is exclusively MySQL and PostgreSQL-compatible. Microsoft SQL Server is supported on Amazon RDS but NOT on Aurora.

**🔑 Keyword trick:** "Aurora" → **MySQL + PostgreSQL only**

RDS supports: MySQL, PostgreSQL, SQL Server, Oracle, MariaDB, IBM Db2.
If question mentions SQL Server or Oracle → **RDS**, not Aurora.

---

### Q47
**A company wants to give customers the ability to view specific data hosted in Amazon S3 buckets while keeping control over the full datasets. Which S3 feature will meet these requirements?**

- A. S3 Storage Lens
- B. S3 Cross-Region Replication (CRR)
- C. S3 Versioning
- D. S3 Access Points

**✅ Answer: D. S3 Access Points**

**Explanation:** S3 Access Points create unique access endpoints with specific permissions for different customers, giving each access only to data they're allowed to see while the company retains full control of the entire bucket.

**🔑 Keyword trick:** "Different customers + specific access to subset of S3 data" → **S3 Access Points**

Think of Access Points as customized doors into the same S3 bucket — each customer gets their own door with their own permissions.

---

### Q48
**A company needs to optimize the cost of its compute resources. Which type of workload should be run on Amazon EC2 Reserved Instances?**

- A. A steady-state workload that requires a particular EC2 instance configuration for a long period of time
- B. A short-term workload that can be interrupted
- C. A steady-state workload that does not require a long-term commitment
- D. A short-term workload that cannot be interrupted

**✅ Answer: A. Steady-state workload requiring a particular EC2 instance configuration for a long period**

**Explanation:** RIs are designed for predictable, steady-state workloads running continuously over 1-3 years with a known instance configuration.

**🔑 Complete pricing model decision tree:**

| Workload | Best Option |
|---|---|
| Steady-state + long-term + known config | **Reserved Instances** |
| Fault tolerant + interruptible + flexible | **Spot Instances** |
| Periodic / irregular / unpredictable | **On-Demand** |
| Physical isolation required | **Dedicated Hosts** |
| Flexible commitment across instance families | **Savings Plans** |

---

### Q49
**A company plans to move its test workloads to Amazon EC2. The test workloads can be interrupted and are not required to start at a particular time. Which EC2 instance purchasing option is MOST cost-effective?**

- A. On-Demand Instances
- B. Spot Instances
- C. Reserved Instances
- D. Dedicated Hosts

**✅ Answer: B. Spot Instances**

**Explanation:** "Can be interrupted" + "not required to start at a particular time" = classic Spot Instance signal. No commitment, lowest cost, perfect for interruptible test workloads.

**🔑 Keyword trick:** "Can be interrupted + flexible timing + cost optimize" → **Spot Instances**

---

### Q50
**A company has an application that runs periodically. The application runs for a few hours most days, but runs for 8 hours a day for a week at the end of each month. Which AWS service or feature should be used to host the application?**

- A. Amazon EC2 Standard Reserved Instances
- B. Amazon EC2 On-Demand Instances
- C. AWS Wavelength
- D. Application Load Balancer

**✅ Answer: B. Amazon EC2 On-Demand Instances**

**Explanation:** The workload is periodic and irregular — On-Demand is right since there's no long-term commitment needed and you pay only when running. Reserved Instances waste money on idle hours. Wavelength is for 5G ultra-low latency. ALB is not a compute hosting solution.

**🔑 Keyword trick:** "Periodic + irregular + no commitment needed" → **On-Demand Instances**

---

### Q51
**A company needs to reserve a certain amount of Amazon EC2 compute resources in a specific Availability Zone. Which purchasing option should the company use?**

- A. EC2 Instance Savings Plans
- B. Compute Savings Plans
- C. Regional Reserved Instances
- D. Zonal Reserved Instances

**✅ Answer: D. Zonal Reserved Instances**

**Explanation:** Zonal Reserved Instances reserve capacity in a **specific AZ** — capacity is guaranteed to be available. Regional RIs provide a discount across all AZs in a Region but do NOT reserve capacity in a specific AZ. Savings Plans offer flexible discounts with no capacity reservation.

**🔑 Keyword trick:** "Reserve capacity in a specific AZ" → **Zonal Reserved Instances**

Critical distinction:
- **Zonal RI** → discount + **capacity reservation** in specific AZ
- **Regional RI** → discount across Region + **no capacity reservation**

---

### Q52
**When performing a cost analysis that supports physical isolation of a customer workload, which compute hosting model should be accounted for in the TCO?**

- A. Dedicated Hosts
- B. Reserved Instances
- C. On-Demand Instances
- D. No Upfront Reserved Instances

**✅ Answer: A. Dedicated Hosts**

**Explanation:** Dedicated Hosts provide a physical server dedicated entirely to one customer, ensuring complete physical isolation. Reserved, On-Demand, and No Upfront RI all run on shared hardware with no physical isolation.

**🔑 Keyword trick:** "Physical isolation + dedicated physical server" → **Dedicated Hosts**

Key distinction:
- **Dedicated Hosts** → entire physical server, control instance placement, used for licensing + compliance
- **Dedicated Instances** → dedicated hardware, no placement control
- **Reserved/On-Demand** → shared hardware

---

### Q53
**Which AWS service or tool should a company use to forecast AWS spending?**

- A. Amazon DevPay
- B. AWS Organizations
- C. AWS Trusted Advisor
- D. Cost Explorer

**✅ Answer: D. Cost Explorer**

**Explanation:** Cost Explorer has a built-in forecasting feature that uses historical usage data to predict future costs. DevPay is a legacy deprecated service. Organizations consolidates billing. Trusted Advisor gives best practice recommendations.

**🔑 Keyword trick:**
- "Forecast future spending" → **Cost Explorer**
- "Set alerts on thresholds" → **AWS Budgets**
- "Estimate before deployment" → **Pricing Calculator**
- "Analyze past spending" → **Cost Explorer**

Cost Explorer does double duty — both **analyzing past** and **forecasting future** spending.

---

### Q54
**Where should a company go to search software listings from independent software vendors to find, test, buy, and deploy software that runs on AWS?**

- A. AWS Marketplace
- B. Amazon Lumberyard
- C. AWS Artifact
- D. Amazon CloudSearch

**✅ Answer: A. AWS Marketplace**

**Explanation:** AWS Marketplace is a digital catalog where third-party vendors list software that runs on AWS. Artifact is for compliance reports. CloudSearch is a managed search service. Lumberyard is a discontinued game engine.

**🔑 Keyword trick:** "Independent software vendors + buy/deploy third-party software on AWS" → **AWS Marketplace** (the App Store for AWS)

---

### Q55
**A company needs a solution that can provide automated notifications and perform automated actions if the company's monthly AWS costs exceed a specific threshold. Which AWS service provides this functionality?**

- A. AWS Budgets
- B. AWS Cost Explorer
- C. AWS Trusted Advisor
- D. Amazon Inspector

**✅ Answer: A. AWS Budgets**

**Explanation:** Budgets handles both alerting AND automated actions (applying IAM policies, SCPs, or targeting EC2/RDS instances) when thresholds are breached via Budgets Actions. Cost Explorer visualizes spending. Trusted Advisor gives best practice recommendations. Inspector is security scanning.

**🔑 Keyword trick:** "Automated notifications + automated actions + cost threshold" → **AWS Budgets Actions**

---

### Q56
**A company wants its AWS usage to be more sustainable. The company wants to track, measure, review, and forecast polluting emissions from its AWS applications. Which AWS service can the company use?**

- A. AWS Health Dashboard
- B. AWS Customer Carbon Footprint Tool
- C. AWS Support Center
- D. Amazon QuickSight

**✅ Answer: B. AWS Customer Carbon Footprint Tool**

**Explanation:** The Customer Carbon Footprint Tool shows carbon emissions associated with AWS usage and forecasts future emissions — directly supporting the Sustainability pillar of the Well-Architected Framework (6th pillar, added 2021).

**🔑 Keyword trick:** "Carbon emissions + sustainability + track/forecast" → **AWS Customer Carbon Footprint Tool**

---

### Q57
**A company needs a quick estimate of the cost to run 100 Amazon EC2 instances with AWS Business Support. Which tool should the company use?**

- A. AWS Budgets
- B. AWS Cost and Usage Report
- C. AWS Pricing Calculator
- D. Cost Explorer

**✅ Answer: C. AWS Pricing Calculator**

**Explanation:** Pre-deployment estimate for a hypothetical scenario = Pricing Calculator. Budgets alerts on existing spending. Cost and Usage Report exports billing data for running resources. Cost Explorer analyzes actual spending.

**🔑 Keyword trick:** "Quick estimate + before deployment + model a scenario" → **AWS Pricing Calculator**

---

## DOMAIN 4 — Billing, Pricing, and Support (12%)

---

### Q58
**Which AWS Cloud service can send alerts to customers if custom spending thresholds are exceeded?**

- A. AWS Budgets
- B. AWS Cost Explorer
- C. AWS Cost Allocation Tags
- D. AWS Organizations

**✅ Answer: A. AWS Budgets**

**Explanation:** Budgets sends notifications when spending approaches or exceeds defined thresholds. Cost Explorer visualizes spending. Cost Allocation Tags categorize costs. Organizations consolidates billing across accounts.

**🔑 Keyword trick:** "Alerts + custom spending thresholds + exceeded" → **AWS Budgets**

---

### Q59
**A company must compare the cost of running a MySQL database on an Amazon EC2 instance and Amazon RDS DB instance. Which AWS service or tool should the company use?**

- A. AWS Budgets
- B. AWS Control Tower
- C. AWS Outposts
- D. AWS Pricing Calculator

**✅ Answer: D. AWS Pricing Calculator**

**Explanation:** Comparing costs of two different scenarios before deployment = Pricing Calculator. It lets you model both architectures side by side. Budgets tracks existing spending. Control Tower is governance. Outposts brings AWS on-premises.

**🔑 Keyword trick:** "Compare costs + before deployment" → **AWS Pricing Calculator**

---

### Q60
**A company wants to receive alerts to monitor its overall operating costs for its AWS public cloud infrastructure. Which AWS offering will meet these requirements?**

- A. Amazon EventBridge
- B. Compute Savings Plans
- C. AWS Budgets
- D. Migration Evaluator

**✅ Answer: C. AWS Budgets**

**Explanation:** Budgets sends cost alerts when spending approaches or exceeds thresholds. EventBridge is event-driven automation. Compute Savings Plans is a pricing model. Migration Evaluator assesses on-premises workloads for migration planning.

---

### Q61
**In which categories does AWS Trusted Advisor provide recommended actions?**

- A. Operating system patches
- B. Cost optimization
- C. Service quotas
- D. B & C

**✅ Answer: D. B & C**

**Explanation:** Trusted Advisor's 5 categories: Cost Optimization, Performance, Security, Fault Tolerance, Service Quotas. OS patching is handled by AWS Systems Manager Patch Manager, not Trusted Advisor.

**🔑 Keyword trick — Trusted Advisor's 5 categories (C-P-S-F-S):**
- **C**ost Optimization
- **P**erformance
- **S**ecurity
- **F**ault Tolerance
- **S**ervice Quotas

---

### Q62
**Which AWS service, tool, or feature helps companies reduce costs by identifying underutilized Amazon EC2 instances?**

- A. Amazon Inspector
- B. AWS Trusted Advisor
- C. Consolidated billing
- D. Cost Explorer

**✅ Answer: B. AWS Trusted Advisor**

**Explanation:** Trusted Advisor's Cost Optimization category specifically flags underutilized EC2 instances. Inspector is security scanning. Consolidated billing combines account bills. Cost Explorer visualizes spending trends.

**🔑 Note:** AWS Compute Optimizer is more specific to rightsizing — if it appears as an option alongside Trusted Advisor, Compute Optimizer may be the better answer.

---

## ADDITIONAL CONCEPTS

---

### Q63
**Which option is an AWS Cloud Adoption Framework (AWS CAF) perspective?**

- A. Cloud fluency
- B. Change acceleration
- C. Architecture
- D. Business

**✅ Answer: D. Business**

**Explanation:** The 6 official AWS CAF perspectives are: Business, People, Governance, Platform, Security, Operations. Cloud fluency and change acceleration are CAF capabilities, not perspectives. Architecture is not a perspective.

**🔑 Keyword trick — 6 CAF perspectives (B-P-G-P-S-O):**
- **B**usiness
- **P**eople
- **G**overnance
- **P**latform
- **S**ecurity
- **O**perations

---

### Q64
**Which AWS service or tool does AWS Control Tower use to create resources?**

- A. AWS CloudFormation
- B. AWS Trusted Advisor
- C. AWS Directory Service
- D. AWS Cost Explorer

**✅ Answer: A. AWS CloudFormation**

**Explanation:** AWS Control Tower uses CloudFormation under the hood to provision accounts, OUs, guardrails, and resources when setting up a landing zone. Control Tower = the orchestrator; CloudFormation = the builder.

**🔑 Keyword trick:** "Control Tower + how it creates resources" → **CloudFormation**

---

*Last updated: Mock 2 — June 2026*
*Add to the interactive viewer with Mock 1, Mock 3, and Mock 4 MDs.*
