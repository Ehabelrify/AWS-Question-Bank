# AWS Cloud Practitioner (CLF-C02) — Mock 3 Question Bank

> All questions from Mock 3, organized by exam domain with answers, explanations, and keyword tricks.

---

## 🔑 MOCK 3 KEYWORD ADDITIONS

| Keyword / Phrase | Always Think |
|---|---|
| **Minimize capital investment + no hardware upgrade** | Trade CapEx for OpEx |
| **Configuration changes + history + how resources were modified** | AWS Config |
| **Scale up/down quickly + acquire/release as needed** | Elasticity |
| **Legally obligated to keep data on-premises + use AWS** | AWS Outposts |
| **Connects technology and business (CAF)** | People perspective (TBC) |
| **Rotate + manage + retrieve credentials** | AWS Secrets Manager |
| **High availability + disaster recovery + automatic failover** | Reliability pillar |
| **Shared file system + on-premises + AWS Cloud** | Amazon EFS |
| **Deploy to on-premises servers** | CodeDeploy + OpsWorks |
| **Maximum spending limit + alerts** | AWS Budgets |
| **1-hour response time + minimum plan** | Business Support |
| **24/7 chat + no infra event management + cost-effective** | Business Support |
| **Centralize governance + consolidate payments** | AWS Organizations |
| **Run code in response to S3 event** | AWS Lambda |
| **EC2 includes OS patching** | Always wrong (customer's responsibility) |
| **Governance + compliance + auditing + account activities** | AWS CloudTrail |
| **Improved availability + decreased latency globally** | AWS Global Accelerator |
| **EFS + FSx storage type** | File storage |
| **Add compute when needed + automatic failover** | Reliability pillar |
| **iSCSI + block storage + on-premises** | Storage Gateway Volume Gateway |
| **Streaming data + load into S3/Redshift** | Kinesis Data Firehose |
| **Chatbot + conversational AI** | Amazon Lex |
| **Infrastructure automation tools** | CloudFormation + OpsWorks |
| **Lowest latency to customers** | Deploy in Region closest to customers |
| **Per-socket / per-core licenses + physical isolation** | Dedicated Hosts |
| **Create copies of resources across Regions** | AWS CloudFormation |
| **Troubleshoot network connectivity + IP traffic** | VPC Flow Logs |
| **Container orchestration + cluster management** | Amazon ECS |
| **Efficient use of compute + evolving technology decisions** | Performance Efficiency pillar |
| **Operations perspective capability** | Performance & capacity management |
| **PII + sensitive data discovery + S3** | Amazon Macie |
| **Custom dashboards + metrics + monitor** | Amazon CloudWatch |
| **High availability + low latency within a Region** | Availability Zones |
| **Forecast future traffic + ML + proactive scaling** | Predictive Scaling |
| **Security at subnet level** | Network ACLs |
| **Encrypt data stored by AWS services + manage keys** | AWS KMS |
| **Product recommendations + ML + real-time** | Amazon Personalize |
| **No/intermittent internet + process locally + ship to AWS** | AWS Snowball Edge |
| **Multiple isolated networks in same account** | Amazon VPC |
| **Partial migration EC2 to serverless + flexibility** | Compute Savings Plans |
| **Cannot be interrupted + short/infrequent** | On-Demand Instances |
| **Stateless + occasional downtime + parallel compute** | Spot Instances |
| **infrequently used + archives + long-term backups** | S3 Glacier Flexible Retrieval |
| **Thousands of VPCs + multiple accounts + hub** | AWS Transit Gateway |
| **CloudTrail + design principle** | Traceability |
| **SQL injection + XSS + ALB** | AWS WAF |

---

## DOMAIN 1 — Cloud Concepts (24%)

---

### Q1
**A company wants to use the latest technologies and wants to minimize its capital investment. Instead of upgrading on-premises infrastructure, the company wants to move to the AWS Cloud. Which AWS Cloud benefit does this scenario describe?**

- A. Increased speed to market
- B. The trade of infrastructure expenses for operating expenses
- C. Massive economies of scale
- D. The ability to go global in minutes

**✅ Answer: B. The trade of infrastructure expenses for operating expenses (CapEx → OpEx)**

**Explanation:** "Minimize capital investment" + "instead of upgrading on-premises infrastructure" = the classic CapEx to OpEx shift. Instead of buying/upgrading physical hardware (capital expense), you pay for cloud services as you use them (operating expense).

**🔑 Keyword trick:** "Minimize capital investment + no hardware purchase/upgrade" → **Trade CapEx for OpEx**

The 6 advantages of cloud computing:
1. **Trade CapEx for OpEx** ← this question
2. Benefit from economies of scale
3. Stop guessing capacity
4. Increase speed and agility
5. Stop spending on undifferentiated heavy lifting
6. Go global in minutes

---

### Q2
**Which cloud computing benefit does AWS demonstrate with its ability to offer lower variable costs as a result of high purchase volumes?**

*(See Mock 2 Q2 — repeated concept)*

**✅ Answer: Economies of scale**

---

### Q3
**A user needs the ability to access as many resources as are needed and scale up and down with only a few minutes of notice. Which benefit of the AWS Cloud describes these abilities?**

- A. Reliability
- B. Economy of scale
- C. Elasticity
- D. Pay-as-you-go pricing

**✅ Answer: C. Elasticity**

**Explanation:** Elasticity is the ability to automatically scale resources up and down rapidly based on demand. Reliability is about recovering from failures. Economies of scale is about lower costs from aggregate usage. Pay-as-you-go is the billing model, not the scaling capability.

**🔑 Keyword trick:** "Scale up/down quickly + as many resources as needed on demand" → **Elasticity**

---

### Q4
**Which AWS Cloud benefit describes the ability to acquire resources as they are needed and release resources when they are no longer needed?**

- A. Economies of scale
- B. Elasticity
- C. Agility
- D. Security

**✅ Answer: B. Elasticity**

**Explanation:** Same concept as Q3 — elasticity defined two ways:
- "Scale up and down with minutes of notice" → Elasticity
- "Acquire resources when needed + release when done" → Elasticity

**🔑 Key cloud concept distinctions:**
- **Elasticity** → scale up AND down automatically based on demand
- **Scalability** → ability to handle growth (not necessarily automatic)
- **Agility** → speed of innovation and experimentation
- **Reliability** → staying available and recovering from failure

---

### Q5
**A company runs an application in the AWS Cloud. The levels of traffic vary throughout the week. The company wants to increase reliability at all times, even during high traffic. Which combination of steps will meet this requirement?**

- A. Test recovery procedures
- B. Purchase instances weekly based on the previous week's high traffic
- C. Handle software failures automatically
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** Testing recovery procedures and handling software failures automatically are both Reliability pillar principles. Manual weekly capacity purchasing is the opposite of cloud best practice — elasticity should handle traffic spikes automatically.

**🔑 Keyword trick:** "Manual capacity planning" → **always wrong** in a cloud context.

---

### Q6
**A batch workload takes 5 hours to finish on an Amazon EC2 instance. The amount of data doubles monthly and the processing time is proportional. What is the best cloud architecture to address this consistently growing demand?**

- A. Run the application on a bigger EC2 instance size
- B. Switch to an EC2 instance family that better matches batch requirements
- C. Distribute the application across multiple EC2 instances and run the workload in parallel
- D. Run the application on a bare metal EC2 instance

**✅ Answer: C. Distribute across multiple EC2 instances and run in parallel**

**Explanation:** Scaling vertically (bigger instance) hits limits fast. Running in parallel across multiple instances scales horizontally without bound — "scale out" vs "scale up."

**🔑 Keyword trick:** "Consistently growing demand + proportional processing" → **horizontal scaling / parallel processing**

---

### Q7
**Which of the following are benefits of AWS Global Accelerator?**

- A. Reduced cost to run services on AWS
- B. Improved availability of applications deployed on AWS
- C. Decreased latency to reach applications deployed on AWS
- D. B & C

**✅ Answer: D. B & C**

**Explanation:** Global Accelerator routes traffic through AWS's global network backbone, improving availability by rerouting around failures and decreasing latency. It does NOT reduce cost — it's an additional expense.

**🔑 CloudFront vs Global Accelerator:**
- **CloudFront** → caches content at edge locations (best for static content/media)
- **Global Accelerator** → routes traffic through AWS backbone (best for dynamic content, gaming, IoT, voice)

---

### Q8
**A company is designing AWS architecture that will add compute resources when needed. The architecture also includes a disaster recovery plan with automatic failover. Which pillar of the AWS Well-Architected Framework does this represent?**

- A. Reliability
- B. Operational excellence
- C. Security
- D. Performance efficiency

**✅ Answer: A. Reliability**

**Explanation:** "Add compute when needed" (scale) + "disaster recovery + automatic failover" = core Reliability pillar concepts.

**🔑 Reliability pillar key principles:**
- Automatically recover from failure
- Test recovery procedures
- Scale horizontally
- Stop guessing capacity
- Manage change through automation

---

### Q9
**A company needs to design a solution for the efficient use of compute resources for an enterprise workload. The company needs to make informed decisions as its technology needs evolve. Which pillar of the AWS Well-Architected Framework do these requirements represent?**

- A. Operational excellence
- B. Performance efficiency
- C. Cost optimization
- D. Reliability

**✅ Answer: B. Performance Efficiency**

**Explanation:** Performance Efficiency is about using computing resources efficiently and adapting as technology changes. Cost optimization is about reducing costs. Reliability is about recovering from failures. Operational excellence is about running operations.

**🔑 Keyword trick:** "Efficient use of compute resources + evolving technology decisions" → **Performance Efficiency**

---

### Q10
**A company is planning to migrate to the AWS Cloud. The company is conducting organizational transformation and wants to become more responsive to customer inquiries. Which tasks should the company perform, according to the AWS CAF?**

- A. Realign teams to focus on products and value streams
- B. Create new value propositions with new products and services
- C. Use agile methods to rapidly iterate and evolve
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** Realigning teams around products/value streams (People perspective) and using agile methods to iterate (People/Business perspective) are CAF organizational transformation tasks. Creating new products is a business strategy decision, not a CAF transformation task.

---

### Q11
**A company's headquarters is on a different continent from where the majority of its customers live. The company wants the lowest latency to customers. Which solution will provide the LOWEST network latency?**

- A. Place the resources in the AWS Region closest to the company's headquarters. Move resources to the AZ closest to customers
- B. Place all workloads in the AWS Region closest to the company's headquarters
- C. Place all workloads in the AWS Region closest to the majority of customers
- D. Place the resources in AWS edge locations closest to the company's headquarters

**✅ Answer: C. Place all workloads in the AWS Region closest to the majority of customers**

**Explanation:** Latency is determined by physical distance between the server and the end user. Deploy resources close to where your users are, not where your HQ is. AZs within a Region don't change continent-level latency.

**🔑 Keyword trick:** "Lowest latency to customers" → **deploy in Region closest to customers**, not HQ

---

## DOMAIN 2 — Security and Compliance (30%)

---

### Q12
**Which AWS service will help protect applications running on AWS from DDoS attacks?**

- A. Amazon GuardDuty
- B. AWS WAF
- C. AWS Shield
- D. Amazon Inspector

**✅ Answer: C. AWS Shield**

**Explanation:** Shield is purpose-built for DDoS protection. Shield Standard is free for all customers; Shield Advanced provides enhanced protection with a 24/7 DDoS response team.

**🔑 Keyword trick:**
- "DDoS attacks" → **AWS Shield**
- "SQL injection / XSS / HTTP attacks" → **AWS WAF**
- "Threat detection + log analysis" → **GuardDuty**
- "Vulnerability scanning" → **Inspector**

---

### Q13
**A company uses AWS Organizations and wants to apply security best practices from the AWS Well-Architected Framework to all of its AWS accounts. Which AWS service will meet these requirements?**

- A. Amazon Macie
- B. Amazon Detective
- C. AWS Control Tower
- D. AWS Secrets Manager

**✅ Answer: C. AWS Control Tower**

**Explanation:** Control Tower automates the setup of a secure multi-account AWS environment (landing zone) and enforces governance policies and guardrails across all accounts in the organization.

**🔑 Key distinction:**
- **AWS Organizations** → the structure (groups accounts into OUs, applies SCPs)
- **AWS Control Tower** → the governance layer built on top of Organizations that automates best practices and guardrails

---

### Q14
**Which AWS service can a company use to rotate, manage, and retrieve database credentials?**

- A. AWS Certificate Manager (ACM)
- B. AWS Secrets Manager
- C. Amazon GuardDuty
- D. AWS Shield

**✅ Answer: B. AWS Secrets Manager**

**Explanation:** "Rotate, manage, and retrieve credentials" is the exact description of Secrets Manager's core function. ACM manages SSL/TLS certificates. GuardDuty is threat detection. Shield is DDoS protection.

**🔑 Keyword trick:** "Rotate + manage + retrieve credentials/secrets" → **AWS Secrets Manager**

Three verbs to memorize: **store, rotate, retrieve** = Secrets Manager every time.

---

### Q15
**A company wants to store data with high availability, encrypt the data at rest, and have direct access to the data over the internet. Which AWS service will meet these requirements MOST cost-effectively?**

- A. Amazon EBS
- B. Amazon S3
- C. Amazon EFS
- D. AWS Storage Gateway

**✅ Answer: B. Amazon S3**

**Explanation:** S3 provides high availability, supports encryption at rest (SSE-S3, SSE-KMS, SSE-C), and objects are directly accessible via HTTPS over the internet. It's the most cost-effective option. EBS and EFS are more expensive and not designed for direct internet access. Storage Gateway is for hybrid connectivity.

**🔑 S3 key facts:**
- 11 nines durability (99.999999999%)
- Supports all encryption at rest options
- Objects accessible via HTTPS
- Most cost-effective general-purpose storage on AWS

---

### Q16
**Under the AWS shared responsibility model, which of the following are customer responsibilities?**

- A. Setting up server-side encryption on an Amazon S3 bucket
- B. Amazon RDS instance patching
- C. Network and firewall configurations
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** S3 encryption is opt-in (customer enables it) and network/firewall configuration (security groups, NACLs, VPC routing) are customer responsibilities. RDS patching is AWS's responsibility — fully managed service.

**🔑 Critical distinction:**
- **EC2 OS patching** → Customer
- **RDS patching** → AWS (fully managed)
- **S3 encryption** → Customer (opt-in)
- **Network/firewall config** → Customer

---

### Q17
**Which task is the customer's responsibility, according to the AWS shared responsibility model?**

- A. Maintaining the infrastructure needed to run AWS Lambda
- B. Updating the operating system of Amazon DynamoDB instances
- C. Maintaining Amazon S3 infrastructure
- D. Updating the guest operating system on Amazon EC2 instances

**✅ Answer: D. Updating the guest operating system on Amazon EC2 instances**

**Explanation:** EC2 guest OS patching is always the customer's responsibility. Lambda infrastructure, DynamoDB OS, and S3 infrastructure are all fully managed by AWS.

**🔑 Golden pattern:**
- **EC2 guest OS** → **Customer** (you have full OS access)
- **RDS OS** → AWS
- **DynamoDB OS** → AWS
- **Lambda** → AWS

---

### Q18
**What are some advantages of using Amazon EC2 instances to host applications in the AWS Cloud instead of on premises?**

- A. EC2 includes operating system patch management
- B. EC2 integrates with Amazon VPC, AWS CloudTrail, and AWS IAM
- C. EC2 has a flexible, pay-as-you-go pricing model
- D. B & C

**✅ Answer: D. B & C**

**Explanation:** AWS ecosystem integration and pay-as-you-go pricing are genuine EC2 advantages. EC2 does NOT include OS patch management — that's the customer's responsibility under the shared responsibility model.

**🔑 Keyword trick:** "EC2 includes OS patch management" → **always wrong**

---

### Q19
**Which AWS services allow users to monitor and retain records of account activities that include governance, compliance, and auditing?**

- A. Amazon CloudWatch
- B. AWS CloudTrail
- C. Amazon GuardDuty
- D. A & B

**✅ Answer: B. AWS CloudTrail**

**Explanation:** CloudTrail records every API call and account activity for governance, compliance, and auditing. CloudWatch monitors performance metrics — not governance/compliance records. GuardDuty detects threats but doesn't maintain compliance audit records.

**🔑 Keyword trick:** "Governance + compliance + auditing + account activities" → **CloudTrail**

- **CloudTrail** → WHO did WHAT and WHEN (API calls, account activity)
- **CloudWatch** → HOW IS IT PERFORMING (metrics, logs, alarms)

---

### Q20
**A company is building an application on AWS. The application needs to comply with credit card regulatory requirements. The company needs proof that the AWS services and deployment are in compliance. Which actions should the company take?**

- A. Use Amazon Inspector to submit the application for certification
- B. Get the compliance of the application certified by a company assessor
- C. Use AWS Artifact to access AWS documents about the compliance of the services
- D. B & C

**✅ Answer: D. B & C**

**Explanation:** AWS Artifact provides AWS's own compliance reports (PCI DSS, SOC, ISO). A company assessor certifies the company's own application deployment. Inspector scans for vulnerabilities but doesn't certify compliance.

**🔑 Shared responsibility applies to compliance:**
- AWS proves ITS infrastructure is PCI DSS compliant → **AWS Artifact**
- You prove YOUR application is PCI DSS compliant → **your own audit/assessor**

---

### Q21
**Which AWS service provides the ability to detect inadvertent data leaks of personally identifiable information (PII) and user credential data?**

- A. Amazon GuardDuty
- B. Amazon Inspector
- C. Amazon Macie
- D. AWS Shield

**✅ Answer: C. Amazon Macie**

**Explanation:** Macie uses ML to automatically discover, classify, and protect sensitive data in S3, specifically designed to detect PII and credentials.

**🔑 Security service cheat sheet:**
| Service | Purpose |
|---|---|
| **Macie** | Discovers and protects sensitive data (PII) in S3 |
| **GuardDuty** | Threat detection via log analysis |
| **Inspector** | Vulnerability scanning for EC2/containers |
| **Detective** | Investigates security incidents |
| **Security Hub** | Aggregates findings from multiple security services |
| **Shield** | DDoS protection |
| **WAF** | HTTP/Layer 7 attack protection |

---

### Q22
**Which of the following describes a security best practice that can be implemented using AWS IAM?**

- A. Disable AWS Management Console access for all users
- B. Generate secret keys for every IAM user
- C. Grant permissions to users who are required to perform a given task only
- D. Store AWS credentials within Amazon EC2 instances

**✅ Answer: C. Grant permissions to users who are required to perform a given task only**

**Explanation:** This is the **principle of least privilege** — one of the most fundamental IAM security best practices. Storing credentials on EC2 instances is a security anti-pattern (use IAM roles instead). Generating keys for every user is not best practice. Disabling Console access for all users is overly restrictive.

**🔑 Core IAM security best practices:**
- Grant **least privilege** ✓
- Enable **MFA** on all accounts
- Use **IAM roles** instead of access keys where possible
- **Never store** credentials on EC2 instances
- **Never share** credentials
- Rotate access keys regularly
- Never use root account for daily tasks

---

### Q23
**A user would like to encrypt data that is received, stored, and managed by AWS CloudTrail. Which AWS service will provide this capability?**

- A. AWS Secrets Manager
- B. AWS Systems Manager
- C. AWS Key Management Service (AWS KMS)
- D. AWS Certificate Manager

**✅ Answer: C. AWS KMS**

**Explanation:** KMS manages the encryption keys used to encrypt CloudTrail log files stored in S3. Secrets Manager stores credentials. Systems Manager is for operational management. ACM manages SSL/TLS certificates for in-transit encryption.

**🔑 Keyword trick:**
- **KMS** → manages encryption **keys**, encrypts data **at rest**
- **Secrets Manager** → stores **credentials/secrets**
- **ACM** → manages **certificates** for **in-transit** encryption

---

### Q24
**A company needs to connect on-premises applications to AWS Cloud storage by using iSCSI connectivity. Which AWS solution can the company use?**

- A. AWS Storage Gateway file gateway
- B. Amazon API Gateway
- C. AWS Storage Gateway volume gateway
- D. AWS Transit Gateway

**✅ Answer: C. AWS Storage Gateway volume gateway**

**Explanation:** Volume Gateway presents cloud-backed storage volumes to on-premises applications using the iSCSI block protocol. File Gateway uses NFS/SMB. API Gateway manages APIs. Transit Gateway connects VPCs.

**🔑 Storage Gateway types:**

| Gateway Type | Protocol | Use Case |
|---|---|---|
| **File Gateway** | NFS / SMB | On-premises file access backed by S3 |
| **Volume Gateway** | **iSCSI** | Block storage volumes for on-premises apps |
| **Tape Gateway** | iSCSI VTL | Virtual tape library for backup software |

**🔑 Keyword trick:** "iSCSI + block storage + on-premises" → **Volume Gateway** every time

---

### Q25
**Which AWS service or feature can be used to control inbound and outbound traffic on an Amazon EC2 instance?**

- A. Internet gateways
- B. AWS Identity and Access Management (IAM)
- C. Network ACLs
- D. Security groups

**✅ Answer: D. Security groups**

**Explanation:** Security groups operate at the instance level, acting as a virtual firewall for EC2 instances. Network ACLs operate at the subnet level. Internet gateways connect VPCs to the internet. IAM manages AWS service access permissions, not network traffic.

**🔑 Keyword trick:**
- "Control traffic on an EC2 instance / instance level" → **Security Groups**
- "Control traffic on a subnet / subnet level" → **Network ACLs**

| Feature | Security Groups | Network ACLs |
|---|---|---|
| Level | Instance | Subnet |
| State | Stateful | Stateless |
| Rules | Allow only | Allow + Deny |

---

### Q26
**Which VPC component provides a layer of security at the subnet level?**

- A. Security groups
- B. Network ACLs
- C. NAT gateways
- D. Route tables

**✅ Answer: B. Network ACLs**

**Explanation:** Network ACLs are the security layer at the subnet level. Security groups are at the instance level. NAT gateways provide outbound internet access for private subnets. Route tables direct traffic flow.

---

### Q27
**A company has an AWS-hosted website behind an ALB. The company wants to safeguard the website from SQL injection or cross-site scripting. Which AWS service should the company use?**

- A. Amazon GuardDuty
- B. AWS WAF
- C. AWS Trusted Advisor
- D. Amazon Inspector

**✅ Answer: B. AWS WAF**

**Explanation:** WAF blocks Layer 7 attacks including SQL injection and XSS, and integrates directly with ALB. GuardDuty detects threats. Trusted Advisor gives best practice recommendations. Inspector scans for vulnerabilities.

**🔑 Keyword trick:** "SQL injection + XSS + ALB/CloudFront" → **AWS WAF** every time

---

### Q28
**A company needs a history report about how its Amazon EC2 instances were modified last month. Which AWS service can be used?**

- A. AWS Service Catalog
- B. AWS Config
- C. Amazon CloudWatch
- D. AWS Artifact

**✅ Answer: B. AWS Config**

**Explanation:** AWS Config continuously records configuration changes to AWS resources and maintains a history of those changes over time.

**🔑 Key distinction:**
- **CloudTrail** → WHO made the API call (identity + action)
- **AWS Config** → WHAT changed in the resource configuration (before vs after state)
- **CloudWatch** → HOW IS IT PERFORMING (metrics and logs)

"How was it modified" = **Config**. "Who modified it" = **CloudTrail**.

---

### Q29
**A company deployed an Amazon EC2 instance last week. A developer realizes the EC2 instance is no longer running and is no longer on the list. What can the developer do to generate a recent history of the EC2 instance?**

- A. Run Cost Explorer to identify the start time and end time of the EC2 instance
- B. Use Amazon Inspector to find out when the EC2 instance was stopped
- C. Perform a search in AWS CloudTrail to find all EC2 instance-related events
- D. Use AWS Secrets Manager to display hidden termination logs of the EC2 instance

**✅ Answer: C. Perform a search in AWS CloudTrail to find all EC2 instance-related events**

**Explanation:** CloudTrail records every API call including who terminated the instance, when, and from where. Cost Explorer shows billing data. Inspector scans for vulnerabilities. Secrets Manager stores credentials.

**🔑 Keyword trick:** "Who did what + when + history of events on a resource" → **AWS CloudTrail**

CloudTrail forensic use case: find who called `TerminateInstances`, when it happened, from what IP, using what credentials.

---

### Q30
**Which AWS Cloud design principle does a company follow by using AWS CloudTrail?**

- A. Recover automatically
- B. Perform operations as code
- C. Measure efficiency
- D. Ensure traceability

**✅ Answer: D. Ensure traceability**

**Explanation:** CloudTrail logs every API call, implementing the "ensure/activate traceability" design principle from the Security pillar.

**🔑 Keyword trick:** "CloudTrail + design principle" → **Traceability** every time across all mocks

---

## DOMAIN 3 — Cloud Technology and Services (34%)

---

### Q31
**A company uses AWS Organizations and wants to apply security best practices to all AWS accounts. Which AWS service will meet these requirements?**

*(Repeated — see Q13)*

**✅ Answer: C. AWS Control Tower**

---

### Q32
**A company wants to migrate its on-premises application to the AWS Cloud. The company is legally obligated to retain certain data in its on-premises data center. Which AWS service or feature will support this requirement?**

- A. AWS Wavelength
- B. AWS Local Zones
- C. VMware Cloud on AWS
- D. AWS Outposts

**✅ Answer: D. AWS Outposts**

**Explanation:** AWS Outposts brings AWS infrastructure, services, and tools physically into your on-premises data center, allowing AWS services to run locally while meeting data residency requirements. Wavelength is for 5G edge. Local Zones are AWS-managed mini-regions. VMware Cloud on AWS doesn't address on-premises data residency.

**🔑 Infrastructure distinctions:**
- **Outposts** → AWS rack in YOUR data center, your physical location
- **Local Zones** → AWS-managed mini-region closer to a city
- **Wavelength** → AWS compute at 5G carrier edge locations
- **Edge locations** → CloudFront/Route 53 caching points

---

### Q33
**A company runs a MySQL database in its on-premises data center. The company wants to run a copy in the AWS Cloud. Which AWS service would support this workload?**

- A. Amazon RDS
- B. Amazon Neptune
- C. Amazon ElastiCache for Redis
- D. Amazon QLDB

**✅ Answer: A. Amazon RDS**

**Explanation:** RDS supports MySQL natively. Neptune is a graph database. ElastiCache is in-memory caching. QLDB is an immutable ledger database.

**🔑 DB cheat sheet:**
- **RDS** → relational, managed, MySQL/PostgreSQL/SQL Server/Oracle/MariaDB
- **Aurora** → MySQL/PostgreSQL compatible, higher performance
- **DynamoDB** → NoSQL
- **Neptune** → graph database
- **QLDB** → immutable ledger
- **ElastiCache** → in-memory caching

---

### Q34
**A company runs business applications in an on-premises data center and in the AWS Cloud. The company needs a shared file system that can be available to both environments. Which AWS service meets these requirements?**

- A. Amazon EBS
- B. Amazon S3
- C. Amazon ElastiCache
- D. Amazon EFS

**✅ Answer: D. Amazon EFS**

**Explanation:** EFS is a managed NFS file system that can be mounted simultaneously by EC2 instances AND on-premises servers via Direct Connect or VPN. EBS attaches to a single EC2 instance. S3 is object storage, not a mountable file system. ElastiCache is in-memory caching.

**🔑 Keyword trick:** "Shared file system + multiple environments + on-premises + AWS" → **Amazon EFS**

**Storage distinctions:**
- **EBS** → block storage, single EC2 instance
- **EFS** → shared file system, multiple instances + on-premises, NFS
- **S3** → object storage, internet accessible, not mountable
- **FSx** → managed Windows File Server (SMB) or Lustre (HPC)

---

### Q35
**Which of the following services could be used to deploy an application to servers running on-premises?**

- A. AWS Elastic Beanstalk
- B. AWS OpsWorks
- C. AWS CodeDeploy
- D. B & C

**✅ Answer: D. B & C**

**Explanation:** OpsWorks (Chef/Puppet) and CodeDeploy both support deployment to on-premises servers. Elastic Beanstalk is AWS-only PaaS with no on-premises capability.

**🔑 Keyword trick:** "Deploy to on-premises servers" → **CodeDeploy** and/or **OpsWorks**. Elastic Beanstalk → **AWS only**.

---

### Q36
**A company needs to run code in response to an event notification that occurs when objects are uploaded to an Amazon S3 bucket. Which AWS service will integrate directly with the event notification?**

- A. AWS Lambda
- B. Amazon EC2
- C. Amazon ECR
- D. AWS Elastic Beanstalk

**✅ Answer: A. AWS Lambda**

**Explanation:** Lambda executes code triggered by events including S3 object uploads. EC2 runs continuously. ECR stores container images. Elastic Beanstalk is PaaS.

**🔑 Classic Lambda trigger sources:**
- S3 object uploads
- DynamoDB streams
- API Gateway requests
- EventBridge events
- SNS/SQS messages
- CloudWatch alarms

---

### Q37
**Amazon Elastic File System (Amazon EFS) and Amazon FSx offer which type of storage?**

- A. File storage
- B. Object storage
- C. Block storage
- D. Instance store

**✅ Answer: A. File storage**

**Explanation:** EFS and FSx are both managed file system services providing file-level storage. Block storage = EBS. Object storage = S3. Instance store = ephemeral storage attached to EC2.

**🔑 AWS storage type cheat sheet:**
| Storage Type | AWS Service |
|---|---|
| **File storage** | Amazon EFS, Amazon FSx |
| **Block storage** | Amazon EBS, EC2 Instance Store |
| **Object storage** | Amazon S3, S3 Glacier |

---

### Q38
**A company has a fleet of cargo ships with sensors that collect data at sea where there is intermittent or no internet connectivity. The company needs to collect, format, and process the data at sea and move the data to AWS later. Which AWS service should the company use?**

- A. AWS IoT Core
- B. Amazon Lightsail
- C. AWS Storage Gateway
- D. AWS Snowball Edge

**✅ Answer: D. AWS Snowball Edge**

**Explanation:** Snowball Edge is a physical device with built-in compute capability that works offline, processes data locally, then ships back to AWS for upload. IoT Core requires internet connectivity. Lightsail is simplified cloud hosting. Storage Gateway requires internet connectivity.

**🔑 Snow family:**
- **Snowball Edge** → physical device + local compute + offline processing + ships to AWS
- **Snowball** → data transfer only, no compute
- **Snowmobile** → exabyte-scale transfer via shipping container truck

**🔑 Keyword trick:** "No/intermittent internet + collect + process locally + move to AWS later" → **Snowball Edge**

---

### Q39
**A company wants to create multiple isolated networks in the same AWS account. Which AWS service or component will provide this functionality?**

- A. AWS Transit Gateway
- B. Internet gateway
- C. Amazon VPC
- D. Amazon EC2

**✅ Answer: C. Amazon VPC**

**Explanation:** You can create multiple VPCs within a single AWS account, each acting as a logically isolated network (up to 5 per Region by default). Transit Gateway connects VPCs together but doesn't create them. Internet gateway connects a VPC to the internet. EC2 is compute.

**🔑 Keyword trick:** "Multiple isolated networks in the same account" → **Amazon VPC**

---

### Q40
**A company needs to store infrequently used data for data archives and long-term backups. Which AWS service or storage class will meet these requirements MOST cost-effectively?**

- A. Amazon FSx for Lustre
- B. Amazon EBS
- C. Amazon EFS
- D. Amazon S3 Glacier Flexible Retrieval

**✅ Answer: D. Amazon S3 Glacier Flexible Retrieval**

**Explanation:** S3 Glacier Flexible Retrieval is purpose-built for archival storage with retrieval times of minutes to hours at very low cost. EFS, FSx, and EBS are all more expensive active storage options not designed for archives.

**🔑 S3 storage class cheat sheet:**
| Use Case | Storage Class |
|---|---|
| Frequent access | S3 Standard |
| Unknown/mixed patterns | S3 Intelligent-Tiering |
| Infrequent but immediate retrieval | S3 Standard-IA |
| **Long-term archive + minutes retrieval** | **S3 Glacier Flexible Retrieval** |
| Cheapest + hours/days retrieval | S3 Glacier Deep Archive |

---

### Q41
**A pharmaceutical company has thousands of VPCs in various AWS accounts that it wants to interconnect. Which AWS service or feature should the company use to help simplify management and reduce operational costs?**

- A. VPC endpoint
- B. AWS Direct Connect
- C. AWS Transit Gateway
- D. VPC peering

**✅ Answer: C. AWS Transit Gateway**

**Explanation:** Transit Gateway acts as a central hub connecting thousands of VPCs across multiple accounts through a single gateway. VPC Peering requires individual connections between each pair and doesn't scale (1000 VPCs = ~500,000 peering connections vs 1000 connections to Transit Gateway hub).

**🔑 Keyword trick:** "Thousands of VPCs + multiple accounts + simplify + hub" → **AWS Transit Gateway**

---

### Q42
**A company runs Amazon EC2 instances in a research lab. The instances run for 3 hours each week and cannot be interrupted. What is the MOST cost-effective instance purchasing option?**

- A. Compute Savings Plan
- B. On-Demand Instances
- C. Convertible Reserved Instances
- D. Spot Instances

**✅ Answer: B. On-Demand Instances**

**Explanation:** 3 hours/week = too short and infrequent for any commitment-based pricing. "Cannot be interrupted" rules out Spot. Savings Plans and Reserved Instances require 1-3 year commitments wasteful for 3 hours/week.

**🔑 Keyword trick:** "Cannot be interrupted + short/infrequent + no commitment" → **On-Demand**

---

### Q43
**A company wants to build a new web application. The application must meet the on-demand load for periods of heavy activity. Which AWS services or resources provide the necessary workload adjustments?**

- A. Amazon Machine Image (AMI)
- B. Amazon EC2 Auto Scaling
- C. AWS Lambda
- D. B & C

**✅ Answer: D. B & C**

**Explanation:** EC2 Auto Scaling adds/removes instances based on demand. Lambda scales automatically at the function level. AMIs are templates for launching instances — they don't scale anything on their own.

**🔑 Keyword trick:** "AMI" in a scaling question → **always wrong**, it's just a blueprint.

---

### Q44
**A developer needs to build an application for a retail company. The application must provide real-time product recommendations based on machine learning. Which AWS service should the developer use?**

- A. AWS Health Dashboard
- B. Amazon Personalize
- C. Amazon Forecast
- D. Amazon Transcribe

**✅ Answer: B. Amazon Personalize**

**Explanation:** Personalize is AWS's ML service for real-time personalized recommendations. Forecast is for time-series predictions (demand, inventory). Transcribe converts speech to text. Health Dashboard shows AWS service health.

**🔑 ML service cheat sheet:**
| Service | Purpose |
|---|---|
| **Personalize** | Real-time personalized recommendations |
| **Forecast** | Time-series forecasting (demand, inventory) |
| **Kendra** | Enterprise search |
| **Lex** | Chatbots + conversational AI |
| **Rekognition** | Image/video analysis |
| **Comprehend** | NLP/sentiment analysis |
| **Transcribe** | Speech to text |
| **Polly** | Text to speech |
| **Translate** | Language translation |
| **Textract** | Extract text from documents |
| **SageMaker** | Build/train/deploy custom ML models |

---

### Q45
**A company has deployed several relational databases on Amazon EC2 instances. Every month, the database software vendor releases new security patches. What is the MOST efficient way to apply the security patches?**

- A. Connect to each database instance monthly and manually apply patches
- B. Enable automatic patching for the instances using the Amazon RDS console
- C. In AWS Config, configure a rule for the instances and the required patch level
- D. Use AWS Systems Manager to automate database patching according to a schedule

**✅ Answer: D. Use AWS Systems Manager to automate database patching according to a schedule**

**Explanation:** Systems Manager Patch Manager automates patching across multiple EC2 instances on a defined schedule. Manual patching is inefficient. RDS console patching doesn't apply — databases are on EC2 instances, not RDS. Config tracks compliance but doesn't apply patches.

**🔑 Classic trap:** B sounds right because RDS has automatic patching, but databases are on **EC2 instances** — customer owns OS and software patching on EC2, automated via Systems Manager.

---

### Q46
**A company is considering migration to the AWS Cloud. The company wants a fully managed service that can transfer streaming data from multiple sources to an Amazon S3 bucket. Which AWS service should the company use?**

- A. AWS DataSync
- B. Amazon Kinesis Data Firehose
- C. S3 Select
- D. AWS Transfer Family

**✅ Answer: B. Amazon Kinesis Data Firehose**

**Explanation:** Kinesis Data Firehose is a fully managed service that captures, transforms, and loads streaming data directly into S3, Redshift, and OpenSearch. DataSync moves large amounts of data between on-premises storage and AWS (not streaming). S3 Select retrieves subsets of S3 data. Transfer Family is managed SFTP/FTP.

**🔑 Kinesis services:**
- **Kinesis Data Streams** → real-time streaming, custom consumers, millisecond latency
- **Kinesis Data Firehose** → fully managed, loads streaming data into S3/Redshift/OpenSearch
- **Kinesis Data Analytics** → analyze streaming data with SQL in real-time

**🔑 Keyword trick:** "Multiple sources + streaming data + load into S3 + fully managed" → **Kinesis Data Firehose**

---

### Q47
**A company wants to create a chatbot and integrate it with its current web application. Which AWS service will meet these requirements?**

- A. Amazon Kendra
- B. Amazon Lex
- C. Amazon Textract
- D. Amazon Polly

**✅ Answer: B. Amazon Lex**

**Explanation:** Lex is AWS's service for building conversational interfaces and chatbots using NLU and ASR (same technology as Amazon Alexa). Kendra is enterprise search. Textract extracts text from documents. Polly converts text to speech.

**🔑 Keyword trick:** "Chatbot + conversational interface + NLU" → **Amazon Lex**

---

### Q48
**Which AWS services can be used as infrastructure automation tools?**

- A. AWS CloudFormation
- B. Amazon CloudFront
- C. AWS OpsWorks
- D. A & C

**✅ Answer: D. A & C**

**Explanation:** CloudFormation provisions infrastructure from templates. OpsWorks configures and manages servers using Chef/Puppet. CloudFront is a CDN — never an automation tool.

**🔑 Keyword trick:** "Infrastructure automation tools" → **CloudFormation + OpsWorks**

---

### Q49
**A company needs to migrate its website from on premises to AWS. The website must be hosted on hardware not shared with other companies. The company wants to use its existing per-socket, per-core software licenses. Which Amazon EC2 instance purchasing option will meet these requirements?**

- A. Dedicated Instance
- B. Reserved Instance
- C. Dedicated Host
- D. On-Demand Instance

**✅ Answer: C. Dedicated Host**

**Explanation:** Dedicated Hosts provide a physical server dedicated to you AND give visibility/control over physical socket/core layout required for BYOL (per-socket/per-core) software licenses. Dedicated Instances run on dedicated hardware but don't provide socket/core visibility for licensing.

**🔑 Critical distinction:**
| Feature | Dedicated Host | Dedicated Instance |
|---|---|---|
| Physical server dedicated | ✓ | ✓ |
| Visibility into sockets/cores | ✓ | ✗ |
| BYOL per-socket/core licenses | ✓ | ✗ |
| Control instance placement | ✓ | ✗ |

**🔑 Keyword trick:** "Per-socket / per-core licensing + physical isolation" → **Dedicated Hosts**

---

### Q50
**Which AWS service enables users to create copies of resources across AWS Regions?**

- A. Amazon ElastiCache
- B. AWS CloudFormation
- C. AWS CloudTrail
- D. AWS Systems Manager

**✅ Answer: B. AWS CloudFormation**

**Explanation:** CloudFormation templates can be deployed to multiple Regions, creating identical copies of infrastructure in each Region. CloudTrail records API calls. Systems Manager is operational management. ElastiCache is in-memory caching.

**🔑 Keyword trick:** "Create copies of resources + multiple Regions + repeatable" → **CloudFormation**

Note: S3 Cross-Region Replication copies S3 objects specifically. For general infrastructure/resource copying across Regions → CloudFormation.

---

### Q51
**Which AWS service or feature is used to troubleshoot network connectivity issues between Amazon EC2 instances?**

- A. AWS Certificate Manager (ACM)
- B. Internet gateway
- C. VPC Flow Logs
- D. AWS CloudHSM

**✅ Answer: C. VPC Flow Logs**

**Explanation:** VPC Flow Logs captures IP traffic information (source/destination IP, ports, protocol, bytes, action) going to and from network interfaces, enabling connectivity troubleshooting.

**🔑 VPC Flow Logs facts:**
- Captures traffic metadata (not packet contents)
- Stored in CloudWatch Logs or S3
- Does NOT affect network throughput or latency
- Cannot **block** traffic — monitoring/analysis only

**🔑 Keyword trick:** "Troubleshoot network connectivity + analyze IP traffic" → **VPC Flow Logs**

---

### Q52
**Which AWS container service will help a user install, operate, and scale the cluster management infrastructure?**

- A. Amazon ECR
- B. AWS Elastic Beanstalk
- C. Amazon ECS
- D. Amazon EBS

**✅ Answer: C. Amazon ECS**

**Explanation:** ECS is AWS's fully managed container orchestration service handling cluster management infrastructure. ECR stores container images. EBS is block storage. Elastic Beanstalk is PaaS.

**🔑 Container services cheat sheet:**
| Service | Purpose |
|---|---|
| **ECR** | Store and manage container images |
| **ECS** | Run and orchestrate containers on AWS |
| **EKS** | Managed Kubernetes service |
| **Fargate** | Serverless compute for containers |

**🔑 Memory rule:** ECR = store images, ECS = run containers

---

### Q53
**A company is considering migration to the AWS Cloud. The company needs a solution that does not require additional code to connect application data from multiple data sources. Which AWS service meets these requirements?**

*(See Mock 2 — Amazon EventBridge)*

**✅ Answer: Amazon EventBridge**

---

### Q54
**Which feature of AWS Auto Scaling will forecast future traffic to schedule changes in the number of EC2 instances at appropriate times?**

- A. Scheduled scaling
- B. Predictive scaling
- C. Target tracking scaling
- D. Step scaling

**✅ Answer: B. Predictive Scaling**

**Explanation:** Predictive Scaling uses ML to analyze historical traffic patterns and proactively scales capacity before demand arrives. Scheduled scaling uses fixed times you define manually. Target tracking maintains a specific metric. Step scaling responds reactively to alarms.

**🔑 Auto Scaling policy types:**
| Policy | How it works |
|---|---|
| **Predictive** | ML forecasts future demand, scales proactively |
| **Scheduled** | Fixed times you define manually |
| **Target Tracking** | Maintains a target metric (e.g., 70% CPU) |
| **Step Scaling** | Scales in steps based on alarm thresholds |

---

### Q55
**A company needs to set a maximum spending limit on AWS services each month and set up alerts when reaching the limit. Which AWS service should the company use?**

- A. Cost Explorer
- B. AWS Trusted Advisor
- C. Service Quotas
- D. AWS Budgets

**✅ Answer: D. AWS Budgets**

**Explanation:** Budgets sets spending thresholds and sends alerts. Cost Explorer analyzes spending. Trusted Advisor gives best practice recommendations. Service Quotas manages resource limits (max EC2 instances, VPCs) — NOT spending limits.

**🔑 Important distinction:** "Service Quotas" = resource limits. "AWS Budgets" = spending limits. Don't confuse them.

---

### Q56
**A company runs Amazon EC2 instances in a research lab. The instances run for 3 hours each week and cannot be interrupted. What is the MOST cost-effective instance purchasing option?**

*(See Q42 — repeated)*

**✅ Answer: B. On-Demand Instances**

---

### Q57
**A company has an application workload that is stateless by design and can sustain occasional downtime. The application performs massively parallel computations. Which Amazon EC2 pricing model should the company choose to reduce cost?**

- A. On-Demand Instances
- B. Spot Instances
- C. Reserved Instances
- D. Dedicated Instances

**✅ Answer: B. Spot Instances**

**Explanation:** Stateless + tolerates interruption/downtime + parallel compute = classic Spot Instance profile. Most cost-effective for workloads that can handle interruption.

**🔑 Keyword trick:** "Stateless + occasional downtime acceptable + parallel compute + reduce cost" → **Spot Instances**

---

### Q58
**A company's application is running on EC2 instances. The company is planning a partial migration to a serverless architecture in the next year and wants to pay for resources up front. Which AWS purchasing option will optimize costs?**

- A. Convertible Reserved Instances
- B. Spot Instances
- C. EC2 Instance Savings Plans
- D. Compute Savings Plans

**✅ Answer: D. Compute Savings Plans**

**Explanation:** Compute Savings Plans cover EC2, Lambda, AND Fargate — providing flexibility as the company migrates from EC2 to serverless. EC2 Instance Savings Plans are locked to specific EC2 family/Region and don't cover Lambda. Convertible RIs are EC2-only. Spot Instances can be interrupted.

**🔑 Savings Plans comparison:**
| Plan | Covers |
|---|---|
| **Compute Savings Plans** | EC2 + Lambda + Fargate (most flexible) |
| **EC2 Instance Savings Plans** | Specific EC2 family + Region only |
| **SageMaker Savings Plans** | SageMaker only |

**🔑 Keyword trick:** "Partial migration EC2 to serverless + flexibility" → **Compute Savings Plans**

---

### Q59
**A company wants to create a set of custom dashboards to collect metrics to monitor its applications. Which AWS service will meet these requirements?**

- A. Amazon CloudWatch
- B. AWS X-Ray
- C. AWS Systems Manager
- D. AWS CloudTrail

**✅ Answer: A. Amazon CloudWatch**

**Explanation:** CloudWatch collects metrics, creates custom dashboards, and sets alarms. X-Ray traces/debugs distributed applications. Systems Manager is operational management. CloudTrail records API calls.

**🔑 Keyword trick:** "Custom dashboards + metrics + monitor applications" → **Amazon CloudWatch**

---

### Q60
**Which AWS service or feature provides high availability and low latency within an AWS Region?**

- A. Edge locations
- B. Availability Zones
- C. AWS Outposts
- D. Amazon Route 53

**✅ Answer: B. Availability Zones**

**Explanation:** AZs are physically separate data centers within a Region, connected by low-latency links. Deploying across multiple AZs provides high availability while keeping latency low. Edge locations are for CloudFront/Route 53 globally. Outposts is on-premises. Route 53 is global DNS.

**🔑 AWS global infrastructure hierarchy:**
- **Edge locations** → global, CloudFront/Route 53, content caching
- **Availability Zones** → within a Region, high availability, low latency between AZs
- **Regions** → geographic areas, data sovereignty
- **Outposts** → on-premises, data residency requirements

---

### Q61
**A company needs to use a serverless interactive query service to analyze data in Amazon S3 supporting standard SQL. Which AWS service will meet these requirements?**

*(See Mock 2 — Amazon Athena)*

**✅ Answer: Amazon Athena**

---

### Q62
**A company wants to create a private, secured and scalable network environment in the AWS Cloud. Which AWS service or feature can be used?**

- A. Amazon ECS
- B. Amazon S3
- C. Amazon VPC
- D. Route tables

**✅ Answer: C. Amazon VPC**

**Explanation:** VPC creates an isolated, private network in the cloud with full control over IP ranges, subnets, routing, and security. Route tables are a component inside a VPC. ECS is container orchestration. S3 is object storage.

---

### Q63
**Each department in a company has its own independent AWS account. New company leadership wants to centralize departmental governance and consolidate payments. How can this be achieved?**

- A. Forward monthly invoices and create IAM roles for cross-account access
- B. Create a new AWS account, configure AWS Organizations, and invite all existing accounts to join
- C. Configure AWS Organizations in each of the existing accounts and link all accounts together
- D. Use Cost Explorer to combine costs and replicate IAM policies across accounts

**✅ Answer: B. Create a new AWS account, configure AWS Organizations, and invite all existing accounts to join**

**Explanation:** AWS Organizations is configured in one management account. All existing accounts are invited to join as member accounts. Billing rolls up automatically to the management account.

**🔑 Correct setup flow:**
1. Create/designate a **management account**
2. Configure **AWS Organizations**
3. **Invite** existing accounts to join as member accounts

---

## DOMAIN 4 — Billing, Pricing, and Support (12%)

---

### Q64
**Which is the MINIMUM AWS Support plan that allows for one-hour target response time for support cases?**

- A. Enterprise
- B. Business
- C. Developer
- D. Basic

**✅ Answer: B. Business**

**Explanation:** Business Support provides 1-hour response time for production system down cases. Enterprise also offers 1-hour (and faster at 15 min for critical) but is NOT the minimum plan. Developer is 12 hours. Basic has no technical support cases.

**🔑 AWS Support plan response times:**
| Plan | Response Time | Key Features |
|---|---|---|
| **Basic** | No cases | Documentation, forums only |
| **Developer** | 12 hours | 1 primary contact, business hours only |
| **Business** | **1 hour** | 24/7 chat/phone/email, unlimited contacts |
| **Enterprise On-Ramp** | 30 minutes | Pool of TAMs |
| **Enterprise** | 15 minutes | Dedicated TAM, infrastructure event management |

**🔑 Keyword trick:** "Minimum plan + 1-hour response" → **Business**. "Minimum" is key — Enterprise also qualifies but costs more.

---

### Q65
**A company is migrating its data center to AWS. The company needs an AWS Support plan that provides chat access to a cloud support engineer 24/7. The company does not require access to infrastructure event management. What is the MOST cost-effective AWS Support plan?**

- A. AWS Enterprise Support
- B. AWS Business Support
- C. AWS Developer Support
- D. AWS Basic Support

**✅ Answer: B. AWS Business Support**

**Explanation:** Business Support provides 24/7 chat, phone, and email access. Enterprise also offers this but includes infrastructure event management (not needed here), making it more expensive than necessary. Developer is business hours only. Basic has no technical support.

**🔑 Keyword trick:** "24/7 chat + no infrastructure event management + most cost-effective" → **Business Support**

---

### Q66
**A company has a fleet of cargo ships. The company needs to collect, format, and process data at sea where there is intermittent or no internet connectivity, and move the data to AWS later. Which AWS service should the company use?**

*(See Q38 — repeated)*

**✅ Answer: D. AWS Snowball Edge**

---

### Q67
**A company has all of its servers in us-east-1 and is considering deployment in a different Region. Which AWS tool should the company use to find pricing information for other Regions?**

- A. Cost Explorer
- B. AWS Budgets
- C. AWS Purchase Order Management
- D. AWS Pricing Calculator

**✅ Answer: D. AWS Pricing Calculator**

**Explanation:** Pricing Calculator lets you model and compare costs across different AWS Regions before deploying. Cost Explorer analyzes actual past spending. Budgets sets alerts. AWS Purchase Order Management manages invoices.

---

### Q68
**Which option is an AWS Cloud Adoption Framework (AWS CAF) perspective?**

- A. Sustainability
- B. Performance efficiency
- C. Governance
- D. Reliability

**✅ Answer: C. Governance**

**Explanation:** Governance is one of the 6 official CAF perspectives. Sustainability, Performance efficiency, and Reliability are all **Well-Architected Framework pillars**, not CAF perspectives.

**🔑 Classic exam trap — CAF vs Well-Architected:**

**CAF Perspectives (B-P-G-P-S-O):**
Business, People, **Governance**, Platform, Security, Operations

**Well-Architected Pillars (OSRPCS):**
Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization, Sustainability

If you see Reliability, Performance Efficiency, Cost Optimization, or Sustainability as a "perspective" option → **always wrong for CAF**.

---

### Q69
**Which option is an AWS CAF foundational capability for the operations perspective?**

- A. Performance and capacity management
- B. Application portfolio management
- C. Identity and access management
- D. Product management

**✅ Answer: A. Performance and capacity management**

**Explanation:** The Operations perspective focuses on running and optimizing cloud workloads day-to-day. Performance and capacity management is a core operational capability. Application portfolio management = Governance. IAM = Security. Product management = Business.

**🔑 CAF Operations perspective capabilities:** performance & capacity management, observability, incident management, change management.

---

### Q70
**Which AWS service is always available free of charge to users?**

- A. Amazon Athena
- B. AWS Identity and Access Management (IAM)
- C. AWS Secrets Manager
- D. Amazon ElastiCache

**✅ Answer: B. AWS Identity and Access Management (IAM)**

**Explanation:** IAM is always free — no charge for creating users, roles, groups, or policies. Athena charges per query. Secrets Manager charges per secret stored. ElastiCache charges per node hour.

**🔑 Always-free AWS services:**
- **IAM** — always free
- **AWS Organizations** — always free
- **AWS CloudFormation** — free (pay for resources created)
- **VPC** — free (pay for optional features like NAT Gateway)
- **AWS Health Dashboard** — always free

---

### Q71
**Which perspective of the AWS CAF connects technology and business?**

- A. Operations
- B. People
- C. Security
- D. Governance

**⚠️ Note: This question was marked wrong in the mock session. The correct answer needs verification.**

**Best assessment:** The **People** perspective bridges the gap between business leadership and technical teams by focusing on organizational change management, culture, and aligning human capabilities with technology goals.

**Alternatively:** The **Governance** perspective connects business and technology by aligning IT strategy with business outcomes and managing risk.

**🔑 Update this answer with the confirmed correct answer from the mock results.**

---

*Last updated: Mock 3 — June 2026*
*Add to the interactive viewer with Mock 1, Mock 2, and Mock 4 MDs.*
