export const resume = {
  profile:
    'Software Development Engineer with 10 years of experience designing high-throughput distributed systems, cloud-native microservices, and data pipelines. Designed financial services that processed 60M+ invoice lines daily and modernized Oracle EBS data flows on AWS. Implemented idempotency controls, automated CI/CD with canary deployments, and designed regional storage to support GDPR and data residency requirements. Built AI agents, offline evaluation pipelines, and retrieval-augmented generation (RAG) workflows for sales and analytics.',
  linkedin: 'https://www.linkedin.com/in/amiya-ranjan-maharana-01b08a72',
  roles: [
    {
      title: 'Senior Software Engineer',
      company: 'Demandbase',
      dates: 'May 2026–Present',
      groups: [
        {
          title: 'Sales AI agents and evaluation',
          highlights: [
            'Built a sales research agent that combines Salesforce CRM and Demandbase data to help sales development representatives research accounts and contacts, identify buying group members, and draft outreach using website engagement, prior calls, and company news.',
            'Designed a Python and FastAPI backend with LangChain and a ReAct loop for tool selection and delegation to subagents. Used Model Context Protocol (MCP) servers for sales playbooks and Server-Sent Events (SSE) to stream progress.',
            'Used Datadog to review questions and answers from offline evaluations and refine tool selection and system prompts.',
            'Built an AI pipeline that summarized Gong call transcripts, identified which buying personas attended or were missing, and recommended next steps for sales reps.',
          ],
        },
        {
          title: 'Analytics and data engineering',
          highlights: [
            'Cut text-to-SQL prompt token usage by 70% by replacing the full Cube.js schema in the system prompt with OpenSearch hybrid retrieval. Combined BM25 keyword search and k-nearest neighbor vector search to retrieve relevant tables and columns, then enabled LiteLLM prompt caching to reduce latency.',
            'Designed a reporting and event logging system for user activity across the platform and led the team through delivery.',
            'Built Apache Airflow DAGs on AWS MWAA to ingest 50,000 frontend and backend activity events per day from Kafka into Apache Iceberg, preserving event source and action for usage analytics. Built a Flyway-style workflow to version and apply Iceberg schema changes.',
          ],
        },
        {
          title: 'Campaign platform and frontend',
          highlights: [
            'Designed an email campaign platform with a chat-based campaign creation interface using Amazon SES and built MCP servers for it with Java Spring.',
            'Modernized React applications with shadcn/ui and RTK Query and added debounced search.',
          ],
        },
      ],
      stack:
        'Python, FastAPI, LangChain, LangGraph, LiteLLM, OpenSearch, RAG, Cube.js, Gong, Amazon SES, Java Spring, MCP, React, shadcn/ui, RTK Query, Kubernetes, Linux, Datadog, Grafana, AWS MWAA, Kafka, Apache Iceberg',
    },
    {
      title: 'Software Development Engineer II',
      company: 'Amazon',
      dates: 'Apr 2022–Apr 2026',
      groups: [
        {
          title: 'Event-driven systems and scale',
          highlights: [
            'Architected an SNS, SQS, and Lambda pipeline processing 300K+ messages daily, moving a business process from a 24-hour batch cycle to five-minute latency and supporting data enrichment and decryption for downstream consumers.',
            'Implemented DynamoDB-backed idempotency to prevent duplicate processing of supplier bank-account update events in a fraud-detection workflow.',
            'Tripled downstream throughput in a DynamoDB Streams fan-out pipeline by filtering vendor profile changes at the source and reducing redundant notifications.',
          ],
        },
        {
          title: 'Financial data and governance',
          highlights: [
            'Built an ETL pipeline moving Oracle EBS supplier and invoice data into an S3 data lake using Apache Hudi, supplemental logging, and Athena for lower-cost ad-hoc queries.',
            'Designed regional AWS storage for financial data to support GDPR and local data residency requirements.',
            'Developed an RPC metadata service that cached Oracle data in DynamoDB, providing sub-millisecond retrieval for 40+ dependent services, supporting backward-compatible supplier synchronization with Oracle EBS, and removing an Oracle database connection bottleneck.',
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
      title: 'AI and retrieval',
      items:
        'AI agents, retrieval-augmented generation (RAG), LLM evaluation, LangChain, LangGraph, OpenSearch, LiteLLM, MCP',
    },
    {
      title: 'Systems design',
      items: 'Distributed systems, microservices, event-driven architecture',
    },
    {
      title: 'Cloud and data',
      items:
        'AWS, data engineering, Airflow, AWS MWAA, Kafka, Apache Iceberg, Apache Hudi, DynamoDB, S3, Athena, Redshift',
    },
    {
      title: 'Languages and frameworks',
      items:
        'Python, FastAPI, Java, Spring, TypeScript, React, RTK Query, Node.js, Ruby, Perl, R',
    },
    {
      title: 'Enterprise systems',
      items:
        'Oracle EBS, Oracle Cloud ERP, ORMB, PL/SQL, SQL, Oracle OAF, Oracle Forms, WebADI, BI Publisher, XML Publisher, SQL*Loader',
    },
    {
      title: 'Delivery and operations',
      items:
        'CI/CD, observability, automated testing, Docker, Kubernetes, CDK, CloudFormation, Jenkins, Selenium, Datadog, Grafana',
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
