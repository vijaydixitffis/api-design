import { Category } from '../types/assessment';

export const assessmentData: Category[] = [
  {
    id: 'architecture',
    name: 'Architecture & Design Principles',
    description: 'Including NFRs',
    completed: false,
    questions: [
      { id: 1, category: 'architecture', text: 'Is the API interface consistent, predictable, and intuitive?' },
      { id: 2, category: 'architecture', text: 'Are scalability mechanisms in place (horizontal scaling, stateless design, caching, sharding)?' },
      { id: 3, category: 'architecture', text: 'Is high availability (HA) addressed (redundant components, failover strategies, disaster recovery)?' },
      { id: 11, category: 'architecture', text: 'Are availability and fault-tolerance targets specified and monitored (such as three 9s, five 9s etc.)?' },
      { id: 4, category: 'architecture', text: 'Are performance goals set & measured (response time, latency, throughput, stress/load tested)?' },
      { id: 5, category: 'architecture', text: 'Does the API follow separation of concerns (business logic vs. transport)?' },
      { id: 6, category: 'architecture', text: 'Are versioning and backward compatibility strategies well defined?' },
      { id: 7, category: 'architecture', text: 'Is documentation up-to-date, comprehensive, and machine-readable (OpenAPI, etc.)?' },
      { id: 8, category: 'architecture', text: 'Is the API stateless where appropriate?' },
      { id: 9, category: 'architecture', text: 'Is the data model clear, normalized, and fit for use (schema design)?' },
      { id: 10, category: 'architecture', text: 'Are reliability requirements addressed (error recovery, retries, idempotency)?' },
    ]
  },
  {
    id: 'rest',
    name: 'REST-Specific Best Practices',
    description: 'Including Richardson Maturity Model',
    completed: false,
    questions: [
      { id: 12, category: 'rest', text: 'Are resource URIs clear, pluralized, and RESTful (nouns, not verbs)?' },
      { id: 13, category: 'rest', text: 'Richardson Maturity Level 0: Does it avoid using HTTP as mere transport for a single endpoint?' },
      { id: 14, category: 'rest', text: 'Richardson Maturity Level 1: Does it expose multiple resources?' },
      { id: 15, category: 'rest', text: 'Richardson Maturity Level 2: Are proper HTTP verbs used for operations?' },
      { id: 16, category: 'rest', text: 'Richardson Maturity Level 3: Are hyperlinks (HATEOAS) present for discoverability?' },
      { id: 17, category: 'rest', text: 'Do HTTP methods follow standards (GET, POST, PUT/PATCH, DELETE)?' },
      { id: 18, category: 'rest', text: 'Are status codes correctly used (200, 201, 204, 400, 404, 500, etc.)?' },
      { id: 19, category: 'rest', text: 'Are query parameters used appropriately for filtering/sorting?' },
      { id: 21, category: 'rest', text: 'Is pagination implemented correctly?' },
      { id: 22, category: 'rest', text: 'Are responses standardized (consistent formats, data envelopes)?' },
    ]
  },
  {
    id: 'security',
    name: 'Security',
    description: 'Authentication, Authorization, and Protection',
    completed: false,
    questions: [
      { id: 46, category: 'security', text: 'Is Security model chosen? CtoB ie User to System or BtoB ie System to System' },
      { id: 23, category: 'security', text: 'Is authentication robust (OAuth2, JWT, API keys)?' },
      { id: 24, category: 'security', text: 'Is authorization granular (role-based, scope-based)?' },
      { id: 25, category: 'security', text: 'Is input validation and sanitization enforced?' },
      { id: 26, category: 'security', text: 'Is data encrypted in transit (TLS/SSL) and at rest?' },
      { id: 27, category: 'security', text: 'Are rate limiting and throttling policies applied?' },
      { id: 28, category: 'security', text: 'Is Data classification set up to handle sensitive data for compliance?' },
      { id: 29, category: 'security', text: 'Are CORS policies appropriately configured?' },
      { id: 30, category: 'security', text: 'Are audit logs and alerts for suspicious activities implemented?' },
      { id: 31, category: 'security', text: 'Are vulnerabilities (OWASP Top 10) regularly assessed and mitigated?' },
      { id: 32, category: 'security', text: 'Are dependencies checked for known security issues and kept up to date?' },
      { id: 33, category: 'security', text: 'Is error information sanitized to prevent information leakage?' },
      { id: 41, category: 'security', text: 'Is data privacy and compliance (GDPR, CCPA) considered?' },
    ]
  },
  {
    id: 'engineering',
    name: 'Engineering & Implementation',
    description: 'Standards and Best Practices',
    completed: false,
    questions: [
      { id: 34, category: 'engineering', text: 'Are code reviews and automated tests (unit, integration) in place?' },
      { id: 35, category: 'engineering', text: 'Is the API deployment pipeline automated (CI/CD)?' },
      { id: 36, category: 'engineering', text: 'Is monitoring, alerting, and logging implemented?' },
      { id: 37, category: 'engineering', text: 'Is performance/load testing conducted regularly?' },
      { id: 38, category: 'engineering', text: 'Is the API documented for internal/external consumers?' },
      { id: 39, category: 'engineering', text: 'Is configuration managed separately (environment variables, secrets)?' },
      { id: 40, category: 'engineering', text: 'Are dependencies up-to-date and patched for vulnerabilities?' },
      { id: 42, category: 'engineering', text: 'Are SLAs and SLOs defined?' },
      { id: 43, category: 'engineering', text: 'Are deprecation and upgrade processes documented?' },
      { id: 44, category: 'engineering', text: 'Are fallback and retry strategies documented for clients?' },
      { id: 45, category: 'engineering', text: 'Is support for localization/internationalization addressed if relevant?' },
    ]
  },
  
];
