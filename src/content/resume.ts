export const resume = {
  profile:
    'Software Development Engineer with 10 years of experience building high-throughput distributed systems, cloud services, and enterprise data workflows. Experience includes large-scale data ingestion, event-driven processing, service reliability, and Oracle EBS and Cloud ERP modernization.',
  roles: [
    {
      title: 'Software Development Engineer II',
      company: 'Amazon',
      dates: 'Apr 2022',
      groups: [
        {
          title: 'Event-driven systems and scale',
          highlights: [
            'Architected an SNS, SQS, and Lambda pipeline processing 300K+ messages daily, moving a business process from a 24-hour batch cycle to near-real-time processing with five-minute latency.',
            'Implemented DynamoDB-backed idempotency for supplier banking updates, preventing duplicate processing and maintaining 100% data consistency for fraud-detection workflows.',
            'Optimized DynamoDB Streams fan-out and filtered profile-change notifications at the source, increasing downstream throughput by 3x while reducing redundant alerts, compute, latency, and cost.',
          ],
        },
        {
          title: 'Financial data and governance',
          highlights: [
            'Built an ETL pipeline moving Oracle EBS supplier and invoice data into an S3 data lake using Apache Hudi, supplemental logging, and Athena for lower-cost ad-hoc queries.',
            'Designed regional AWS storage to meet GDPR, CCA, and local data-residency requirements.',
            'Developed an RPC metadata service that cached Oracle data in DynamoDB, providing sub-millisecond retrieval for 40+ dependent services and supporting backward-compatible supplier synchronization.',
          ],
        },
        {
          title: 'Reliability and delivery',
          highlights: [
            'Built an EventBridge and Lambda circuit breaker that monitors database health and suspends ECS auto scaling during outages to prevent resource thrashing.',
            'Created a reusable health-monitoring and service-control library for internal and AWS compute environments.',
            'Improved search relevance and retrieval speed for Elasticsearch-backed microservices, increasing throughput from 10K to 25K transactions per second.',
            'Built supplier-data APIs across purchase order, accounts payable, accounts receivable, and payment modules, with an audit trail for every attribute change.',
            'Provisioned infrastructure for six microservices with the AWS SDK for TypeScript, canary deployments, and automated rollback.',
            'Integrated full-stack observability and automated unit, integration, and canary testing.',
          ],
        },
      ],
      stack:
        'AWS, CloudWatch, SNS, SQS, DynamoDB, S3, EventBridge, ALB, Lambda, API Gateway, Athena, Redshift, CDK, CloudFormation, TypeScript, Java, Spring, Dagger, Guice, Python, Node.js, Ruby, Perl',
    },
    {
      title: 'Application Development Engineer I',
      company: 'Amazon',
      dates: 'May 2020–Mar 2022',
      groups: [
        {
          title: 'Financial systems and processing',
          highlights: [
            'Built accounts-receivable invoice services processing 60 million+ lines daily across global advertising channels.',
            'Replaced More4Apps with a custom CSV invoice engine, reducing third-party licensing costs.',
            'Optimized PL/SQL programs and financial workflows, reducing month-close time from 12 hours to 4 hours.',
            'Exposed PL/SQL APIs for microservice use and integrated S3 and Glue Catalog for reporting and compliance.',
          ],
        },
        {
          title: 'Automation and operations',
          highlights: [
            'Built an automated Item Return Management system and a PDF generation and email notification service for Professional Services.',
            'Automated period-close reporting for accounting teams, reducing manual work and improving data accuracy.',
            'Provided 24/7 on-call support for financial pipelines and production bottlenecks.',
          ],
        },
      ],
      stack:
        'Oracle EBS (Accounts Payable, Accounts Receivable, General Ledger), PL/SQL, SQL, Oracle OAF, Java, Python, shell scripting, AWS CLI, microservices',
    },
    {
      title: 'Consultant',
      company: 'Deloitte USI',
      dates: 'Sep 2019–Apr 2020',
      groups: [
        {
          title: 'Healthcare and enterprise systems',
          highlights: [
            'Partnered with Oracle technical teams on an ORMB data-conversion framework for legacy migration.',
            'Built shell, SQL, and PL/SQL validation and error-management frameworks for data moving between Oracle Fusion ERP and ORMB.',
            'Implemented chunked UTIL_HTTP web-service integration for high-volume data loads.',
          ],
        },
        {
          title: 'Internal product development',
          highlights: [
            'Built a shipping-delay prediction tool that returned real-time predictions from Excel inputs through a React interface and an R linear-regression service exposed with Plumber API.',
            'Developed a persona-based MERN digital-asset portal with SharePoint integration.',
          ],
        },
      ],
      stack:
        'ORMB, Oracle Database, SQL, PL/SQL, React, MongoDB, Node.js, R, Oracle Cloud ERP, BI Publisher',
    },
    {
      title: 'Business Technology Analyst',
      company: 'Deloitte USI',
      dates: 'Nov 2016–Aug 2019',
      groups: [
        {
          title: 'Automation and product development',
          highlights: [
            'Built a Raspberry Pi and Python IoT workflow that created purchase and sales orders in Oracle Cloud ERP, with one-click SMS approvals through Twilio.',
            'Developed a Java desktop SQL IDE for Oracle Cloud ERP web services with role-based access control, packaged as a licensed Windows application.',
            'Automated 20+ ERP workflows with Selenium and Jenkins, reducing supplier data-load time by 5x.',
          ],
        },
        {
          title: 'ERP and financial engineering',
          highlights: [
            'Led technical work for Chart of Accounts restructuring across procure-to-pay and order-to-cash modules, maintaining data integrity through accounting migrations.',
            'Built SQL*Loader and PL/SQL conversion programs for legacy item-master and order-management data from acquired companies.',
            'Customized Oracle Forms with Forms Personalization and built WebADI extensions for financial calculations, including GL Excess Penalties and STM Rate Loads.',
            'Designed 50+ business-critical supply-chain and financial audit reports using XML Publisher, BI Publisher, and RDF.',
          ],
        },
      ],
      stack:
        'Java, Selenium, Java Swing, Oracle Cloud ERP, Oracle Forms, WebADI, BI Publisher, Oracle RDF, Python, Twilio, SQL, PL/SQL, Oracle SCM',
    },
  ],
  skills: [
    {
      title: 'Cloud and data',
      items:
        'AWS, SNS, SQS, Lambda, DynamoDB, S3, EventBridge, CloudWatch, API Gateway, Athena, Redshift, Glue Catalog, Apache Hudi',
    },
    {
      title: 'Languages and frameworks',
      items:
        'Java, TypeScript, Python, Node.js, Ruby, Perl, R, Spring, React, MongoDB',
    },
    {
      title: 'Enterprise systems',
      items:
        'Oracle EBS, Oracle Cloud ERP, ORMB, PL/SQL, SQL, Oracle OAF, Oracle Forms, WebADI, BI Publisher, XML Publisher, SQL*Loader',
    },
    {
      title: 'Delivery and testing',
      items: 'CDK, CloudFormation, Jenkins, Selenium, unit, integration, and canary testing',
    },
  ],
  education: [
    {
      institution: 'Veer Surendra Sai University of Technology, Burla',
      qualification: 'B.Tech, Electronics & Telecommunication Engineering',
      dates: 'Aug 2012–Apr 2016',
      result: '8.73 CGPA',
    },
    {
      institution: 'DAV Public School, Unit 8',
      qualification: '12th, Science (CBSE)',
      dates: 'Apr 2010–Mar 2012',
      result: '92.4%',
    },
    {
      institution: 'DAV Public School, Unit 8',
      qualification: '10th (CBSE)',
      dates: 'Apr 2009–Mar 2010',
      result: '91%',
    },
  ],
} as const
