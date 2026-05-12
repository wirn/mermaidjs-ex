```mermaid
flowchart LR
  subgraph clientLayer["Client layer"]
    customerWebApp["Customer Web App<br/>Andreas Finnman"]
    mobileApp["Mobile App<br/>Anna Söderström"]
    adminPortal["Admin Portal<br/>Anton Högström"]
    backofficePortal["Backoffice Portal<br/>Anton Täcklind"]
    partnerPortal["Partner Portal<br/>Axel Kennedal"]
  end

  subgraph apiLayer["API / edge layer"]
    apiGateway["API Gateway<br/>Caroline Borgström"]
    webBff["Web BFF<br/>Cecilia Karlsson"]
    mobileBff["Mobile BFF<br/>Christian Gräf"]
    partnerApi["Partner API<br/>Daniel Holmström Wikell"]
    authEndpoint["Auth Endpoint<br/>Daniel Persson"]
  end

  subgraph serviceLayer["Application / service layer"]
    customerService["Customer Service<br/>Daniel Sebring"]
    accountService["Account Service<br/>Emma Henriksson"]
    orderService["Order Service<br/>Eric Björklund"]
    paymentService["Payment Service<br/>Erik Blondell"]
    notificationService["Notification Service<br/>Georg Sandholm"]
    pricingService["Pricing Service<br/>Hans Ehrenborg"]
    searchService["Search Service<br/>Henrik Bergdahl"]
    reportingService["Reporting Service<br/>Jens Kristensen"]
    userProfileService["User Profile Service<br/>Johan Wallén"]
    consentService["Consent Service<br/>Lina Björklund"]
  end

  subgraph dataLayer["Data layer"]
    customerDb[("Customer Database<br/>Ludwig Eliasson Bergström")]
    orderDb[("Order Database<br/>Marcus Westerman")]
    paymentDb[("Payment Database<br/>Matilda Bouchet")]
    reportingDb[("Reporting Database<br/>Mattias Malmqvist")]
    auditLogStore[("Audit Log Store<br/>Maximilian Mannila")]
    redisCache[("Redis Cache<br/>Mikaela Kurtson Bellman")]
    searchIndex[("Search Index<br/>Paul Wiren")]
  end

  subgraph integrationLayer["Integration / messaging"]
    eventBus["Event Bus<br/>Petri Teeri"]
    messageQueue["Message Queue<br/>Sebastian Pegert"]
    crmIntegration["CRM Integration<br/>Shao Sum"]
    paymentProviderIntegration["Payment Provider Integration<br/>Stephan Richter"]
  end

  subgraph infrastructureLayer["Infrastructure"]
    kubernetesCluster["Kubernetes Cluster<br/>Tobias Sebring"]
    secretsManager["Secrets Manager<br/>Tomas Bylund"]
    monitoringLogging["Monitoring & Logging<br/>Tomasz Czekierda"]
    cicdPipeline["CI/CD Pipeline<br/>Åsa Svensson"]
  end

  customerWebApp --> webBff
  mobileApp --> mobileBff
  adminPortal --> apiGateway
  backofficePortal --> apiGateway
  partnerPortal --> partnerApi

  webBff --> apiGateway
  mobileBff --> apiGateway
  partnerApi --> apiGateway
  authEndpoint --> apiGateway

  apiGateway --> customerService
  apiGateway --> accountService
  apiGateway --> orderService
  apiGateway --> paymentService
  apiGateway --> searchService

  customerService --> customerDb
  accountService --> customerDb
  orderService --> orderDb
  paymentService --> paymentDb
  reportingService --> reportingDb
  searchService --> searchIndex
  customerService --> redisCache
  customerService --> auditLogStore
  accountService --> userProfileService
  userProfileService --> consentService
  pricingService --> orderService

  notificationService --> messageQueue
  orderService --> eventBus
  paymentService --> eventBus
  eventBus --> reportingService
  messageQueue --> notificationService
  customerService --> crmIntegration
  paymentService --> paymentProviderIntegration

  kubernetesCluster -. Anneli Jungnelius .-> customerService
  kubernetesCluster -. David Värbrand .-> accountService
  kubernetesCluster -. Göran Abonde .-> orderService
  kubernetesCluster -. Henning Alesund .-> paymentService
  kubernetesCluster -. Imtiaz Akhtar .-> notificationService
  kubernetesCluster -. Joakim Grönidin .-> pricingService
  kubernetesCluster -. Johan Stålnacke .-> searchService
  kubernetesCluster -. Johanna Holmgren .-> reportingService
  kubernetesCluster -. Konrad Robertz .-> userProfileService
  kubernetesCluster -. Lars Lindberg .-> consentService

  secretsManager -. Linn Storesund .-> apiGateway
  secretsManager -. Magnus Widerberg .-> paymentService
  monitoringLogging -. Martin Grünwald .-> apiGateway
  monitoringLogging -. Mio Engel .-> kubernetesCluster
  monitoringLogging -. Olle Westerlund .-> customerService
  monitoringLogging -. Per Lidebrandt .-> accountService
  monitoringLogging -. Robert Karlsson .-> orderService
  monitoringLogging -. Robin Bramsäter .-> paymentService
  monitoringLogging -. Terttu Malmgren .-> notificationService
  monitoringLogging -. Vimala Senthil Kumar .-> pricingService
  monitoringLogging -. Yash Seeta .-> searchService
  monitoringLogging -. Anneli Jungnelius .-> reportingService
  monitoringLogging -. David Värbrand .-> userProfileService
  monitoringLogging -. Göran Abonde .-> consentService
  cicdPipeline -. Henning Alesund .-> kubernetesCluster

  classDef clients fill:#d8f3dc,stroke:#2d6a4f,color:#102a1f,stroke-width:2px
  classDef apiEdge fill:#dbeafe,stroke:#2563eb,color:#172554,stroke-width:2px
  classDef services fill:#fef3c7,stroke:#d97706,color:#451a03,stroke-width:2px
  classDef data fill:#fce7f3,stroke:#be185d,color:#500724,stroke-width:2px
  classDef integration fill:#ede9fe,stroke:#7c3aed,color:#2e1065,stroke-width:2px
  classDef infrastructure fill:#e5e7eb,stroke:#4b5563,color:#111827,stroke-width:2px

  class customerWebApp,mobileApp,adminPortal,backofficePortal,partnerPortal clients
  class apiGateway,webBff,mobileBff,partnerApi,authEndpoint apiEdge
  class customerService,accountService,orderService,paymentService,notificationService,pricingService,searchService,reportingService,userProfileService,consentService services
  class customerDb,orderDb,paymentDb,reportingDb,auditLogStore,redisCache,searchIndex data
  class eventBus,messageQueue,crmIntegration,paymentProviderIntegration integration
  class kubernetesCluster,secretsManager,monitoringLogging,cicdPipeline infrastructure
```
