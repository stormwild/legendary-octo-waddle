export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
}

export const categories = [
  "All",
  "Web API Development",
  "Microservices Architecture",
  "Azure DevOps",
  "AWS",
  ".NET Best Practices"
];

export const posts: Post[] = [
  {
    id: "building-restful-apis-aspnet-core",
    title: "Building RESTful APIs with ASP.NET Core",
    excerpt: "Learn best practices for designing and implementing RESTful APIs using ASP.NET Core, including routing, validation, and error handling.",
    content: `
# Building RESTful APIs with ASP.NET Core

ASP.NET Core provides a robust framework for building RESTful APIs. In this post, we'll explore best practices and patterns for creating scalable, maintainable web APIs.

## Setting Up Your API Project

Start by creating a new ASP.NET Core Web API project:

\`\`\`bash
dotnet new webapi -n MyApi
cd MyApi
\`\`\`

## Controller Design

Controllers should be thin and focused on HTTP concerns. Here's a well-structured controller example:

\`\`\`csharp
[ApiController]
[Route("api/[controller]")]
public class ProductsController : ControllerBase
{
    private readonly IProductService _productService;
    
    public ProductsController(IProductService productService)
    {
        _productService = productService;
    }
    
    [HttpGet]
    public async Task<ActionResult<IEnumerable<ProductDto>>> GetProducts()
    {
        var products = await _productService.GetAllAsync();
        return Ok(products);
    }
}
\`\`\`

## Validation and Error Handling

Use FluentValidation for complex validation scenarios and implement global exception handling middleware for consistent error responses.

## Conclusion

Following these patterns will help you build maintainable and scalable APIs with ASP.NET Core.
    `,
    category: "Web API Development",
    date: "2025-10-01",
    readTime: "8 min read",
    author: "Dev Blog"
  },
  {
    id: "microservices-communication-patterns",
    title: "Microservices Communication Patterns in .NET",
    excerpt: "Explore synchronous and asynchronous communication patterns for microservices, including REST, gRPC, and message queues.",
    content: `
# Microservices Communication Patterns in .NET

When building microservices architectures, choosing the right communication pattern is crucial for system performance and reliability.

## Synchronous Communication

### REST APIs
The most common pattern for synchronous communication. Use HttpClient with proper configuration:

\`\`\`csharp
services.AddHttpClient<IOrderService, OrderService>(client =>
{
    client.BaseAddress = new Uri("https://orders-api.example.com");
    client.Timeout = TimeSpan.FromSeconds(30);
});
\`\`\`

### gRPC
For high-performance scenarios, gRPC is an excellent choice:

\`\`\`csharp
services.AddGrpcClient<OrderService.OrderServiceClient>(options =>
{
    options.Address = new Uri("https://orders-grpc.example.com");
});
\`\`\`

## Asynchronous Communication

Use message brokers like RabbitMQ or Azure Service Bus for event-driven architectures:

\`\`\`csharp
public class OrderCreatedEventHandler : IEventHandler<OrderCreatedEvent>
{
    public async Task Handle(OrderCreatedEvent @event)
    {
        // Process the event
        await ProcessOrderAsync(@event.OrderId);
    }
}
\`\`\`

## Best Practices

1. Use circuit breakers for resilience
2. Implement retry policies with exponential backoff
3. Consider eventual consistency
4. Monitor inter-service communication

Choose the pattern that best fits your use case and requirements.
    `,
    category: "Microservices Architecture",
    date: "2025-09-28",
    readTime: "10 min read",
    author: "Dev Blog"
  },
  {
    id: "cicd-pipelines-azure-devops",
    title: "CI/CD Pipelines with Azure DevOps for .NET Applications",
    excerpt: "Set up automated build and deployment pipelines for .NET applications using Azure DevOps YAML pipelines.",
    content: `
# CI/CD Pipelines with Azure DevOps for .NET Applications

Azure DevOps provides powerful CI/CD capabilities for .NET applications. Let's build a complete pipeline from scratch.

## Pipeline Structure

A well-designed pipeline should include build, test, and deployment stages:

\`\`\`yaml
trigger:
  branches:
    include:
      - main
      - develop

pool:
  vmImage: 'ubuntu-latest'

stages:
  - stage: Build
    jobs:
      - job: BuildJob
        steps:
          - task: UseDotNet@2
            inputs:
              version: '8.x'
          
          - task: DotNetCoreCLI@2
            displayName: 'Restore packages'
            inputs:
              command: 'restore'
          
          - task: DotNetCoreCLI@2
            displayName: 'Build solution'
            inputs:
              command: 'build'
              arguments: '--configuration Release'
\`\`\`

## Testing Stage

Include unit tests, integration tests, and code coverage:

\`\`\`yaml
  - stage: Test
    jobs:
      - job: TestJob
        steps:
          - task: DotNetCoreCLI@2
            displayName: 'Run tests'
            inputs:
              command: 'test'
              arguments: '--configuration Release --collect:"XPlat Code Coverage"'
\`\`\`

## Deployment Stage

Deploy to your target environment:

\`\`\`yaml
  - stage: Deploy
    condition: and(succeeded(), eq(variables['Build.SourceBranch'], 'refs/heads/main'))
    jobs:
      - deployment: DeployJob
        environment: 'production'
        strategy:
          runOnce:
            deploy:
              steps:
                - task: AzureWebApp@1
                  inputs:
                    azureSubscription: 'Azure-Connection'
                    appName: 'my-api-app'
                    package: '$(Pipeline.Workspace)/**/*.zip'
\`\`\`

## Best Practices

1. Use YAML pipelines for version control
2. Implement approval gates for production
3. Store secrets in Azure Key Vault
4. Enable branch policies
5. Monitor pipeline performance

With these patterns, you'll have a robust CI/CD pipeline for your .NET applications.
    `,
    category: "Azure DevOps",
    date: "2025-09-25",
    readTime: "12 min read",
    author: "Dev Blog"
  },
  {
    id: "deploying-dotnet-apps-aws-eks",
    title: "Deploying .NET Applications to AWS EKS",
    excerpt: "A comprehensive guide to containerizing .NET applications and deploying them to Amazon Elastic Kubernetes Service (EKS).",
    content: `
# Deploying .NET Applications to AWS EKS

Amazon EKS provides a managed Kubernetes service perfect for running containerized .NET applications at scale.

## Prerequisites

- AWS CLI configured
- kubectl installed
- Docker installed
- eksctl installed

## Containerizing Your .NET Application

Create a multi-stage Dockerfile for optimal image size:

\`\`\`dockerfile
FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["MyApi/MyApi.csproj", "MyApi/"]
RUN dotnet restore "MyApi/MyApi.csproj"
COPY . .
WORKDIR "/src/MyApi"
RUN dotnet build "MyApi.csproj" -c Release -o /app/build

FROM build AS publish
RUN dotnet publish "MyApi.csproj" -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "MyApi.dll"]
\`\`\`

## Creating an EKS Cluster

Use eksctl to create your cluster:

\`\`\`bash
eksctl create cluster \\
  --name my-dotnet-cluster \\
  --region us-east-1 \\
  --nodegroup-name standard-workers \\
  --node-type t3.medium \\
  --nodes 3
\`\`\`

## Kubernetes Deployment

Create a deployment manifest:

\`\`\`yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapi-deployment
spec:
  replicas: 3
  selector:
    matchLabels:
      app: myapi
  template:
    metadata:
      labels:
        app: myapi
    spec:
      containers:
      - name: myapi
        image: <account-id>.dkr.ecr.us-east-1.amazonaws.com/myapi:latest
        ports:
        - containerPort: 8080
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
\`\`\`

## Service and Ingress

Expose your application:

\`\`\`yaml
apiVersion: v1
kind: Service
metadata:
  name: myapi-service
spec:
  type: LoadBalancer
  selector:
    app: myapi
  ports:
  - port: 80
    targetPort: 8080
\`\`\`

## Best Practices

1. Use ECR for container registry
2. Implement health checks
3. Configure horizontal pod autoscaling
4. Use AWS Load Balancer Controller
5. Implement proper logging and monitoring

Your .NET application is now running on EKS with enterprise-grade scalability!
    `,
    category: "AWS",
    date: "2025-09-20",
    readTime: "15 min read",
    author: "Dev Blog"
  },
  {
    id: "container-registry-management-ecr",
    title: "Container Registry Management with AWS ECR",
    excerpt: "Learn how to effectively manage Docker images for .NET applications using Amazon Elastic Container Registry.",
    content: `
# Container Registry Management with AWS ECR

Amazon ECR provides a secure, scalable container registry for storing and managing Docker images.

## Setting Up ECR

Create a repository for your .NET application:

\`\`\`bash
aws ecr create-repository \\
  --repository-name myapi \\
  --region us-east-1 \\
  --image-scanning-configuration scanOnPush=true
\`\`\`

## Authentication

Authenticate Docker to your ECR registry:

\`\`\`bash
aws ecr get-login-password --region us-east-1 | \\
  docker login --username AWS --password-stdin \\
  <account-id>.dkr.ecr.us-east-1.amazonaws.com
\`\`\`

## Building and Pushing Images

Build and tag your .NET application:

\`\`\`bash
docker build -t myapi .
docker tag myapi:latest <account-id>.dkr.ecr.us-east-1.amazonaws.com/myapi:latest
docker push <account-id>.dkr.ecr.us-east-1.amazonaws.com/myapi:latest
\`\`\`

## Image Lifecycle Policies

Implement lifecycle policies to manage image retention:

\`\`\`json
{
  "rules": [
    {
      "rulePriority": 1,
      "description": "Keep last 10 images",
      "selection": {
        "tagStatus": "any",
        "countType": "imageCountMoreThan",
        "countNumber": 10
      },
      "action": {
        "type": "expire"
      }
    }
  ]
}
\`\`\`

Apply the policy:

\`\`\`bash
aws ecr put-lifecycle-policy \\
  --repository-name myapi \\
  --lifecycle-policy-text file://policy.json
\`\`\`

## Security Best Practices

1. Enable image scanning for vulnerabilities
2. Use IAM roles for access control
3. Implement encryption at rest
4. Enable CloudTrail logging
5. Use immutable tags for production images

## CI/CD Integration

Integrate ECR with your CI/CD pipeline:

\`\`\`yaml
- name: Build and push to ECR
  run: |
    aws ecr get-login-password --region us-east-1 | \\
      docker login --username AWS --password-stdin $ECR_REGISTRY
    docker build -t $ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG .
    docker push $ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG
\`\`\`

## Monitoring and Maintenance

Use CloudWatch metrics to monitor:
- Repository storage usage
- Image push/pull counts
- Scan findings

ECR provides a robust foundation for managing your .NET application containers in AWS.
    `,
    category: "AWS",
    date: "2025-09-15",
    readTime: "10 min read",
    author: "Dev Blog"
  },
  {
    id: "dotnet-dependency-injection-best-practices",
    title: "Dependency Injection Best Practices in .NET",
    excerpt: "Master dependency injection patterns and best practices for building maintainable .NET applications.",
    content: `
# Dependency Injection Best Practices in .NET

Dependency Injection (DI) is a fundamental pattern in .NET Core. Let's explore best practices for effective DI implementation.

## Service Lifetimes

Understanding service lifetimes is crucial:

### Transient
Created each time they're requested:

\`\`\`csharp
services.AddTransient<IEmailService, EmailService>();
\`\`\`

Use for lightweight, stateless services.

### Scoped
Created once per request:

\`\`\`csharp
services.AddScoped<IOrderService, OrderService>();
\`\`\`

Perfect for database contexts and request-specific services.

### Singleton
Created once for the application lifetime:

\`\`\`csharp
services.AddSingleton<ICacheService, CacheService>();
\`\`\`

Use for thread-safe, stateless services.

## Constructor Injection

Always prefer constructor injection:

\`\`\`csharp
public class OrderController : ControllerBase
{
    private readonly IOrderService _orderService;
    private readonly ILogger<OrderController> _logger;
    
    public OrderController(
        IOrderService orderService,
        ILogger<OrderController> logger)
    {
        _orderService = orderService;
        _logger = logger;
    }
}
\`\`\`

## Interface Segregation

Keep interfaces focused and specific:

\`\`\`csharp
// Good
public interface IOrderReader
{
    Task<Order> GetByIdAsync(int id);
}

public interface IOrderWriter
{
    Task CreateAsync(Order order);
}

// Avoid
public interface IOrderService
{
    Task<Order> GetByIdAsync(int id);
    Task CreateAsync(Order order);
    Task UpdateAsync(Order order);
    Task DeleteAsync(int id);
    // ... many more methods
}
\`\`\`

## Avoiding Service Locator Anti-Pattern

Don't inject IServiceProvider to resolve dependencies manually:

\`\`\`csharp
// Bad
public class OrderService
{
    private readonly IServiceProvider _serviceProvider;
    
    public void ProcessOrder()
    {
        var emailService = _serviceProvider.GetService<IEmailService>();
    }
}

// Good
public class OrderService
{
    private readonly IEmailService _emailService;
    
    public OrderService(IEmailService emailService)
    {
        _emailService = emailService;
    }
}
\`\`\`

## Factory Pattern for Complex Creation

Use factories when object creation is complex:

\`\`\`csharp
public interface INotificationFactory
{
    INotificationService Create(NotificationType type);
}

services.AddSingleton<INotificationFactory, NotificationFactory>();
\`\`\`

## Testing Benefits

DI makes testing easier:

\`\`\`csharp
[Fact]
public async Task CreateOrder_ShouldSendEmail()
{
    // Arrange
    var mockEmailService = new Mock<IEmailService>();
    var orderService = new OrderService(mockEmailService.Object);
    
    // Act
    await orderService.CreateOrderAsync(new Order());
    
    // Assert
    mockEmailService.Verify(x => x.SendAsync(It.IsAny<Email>()), Times.Once);
}
\`\`\`

## Best Practices Summary

1. Use constructor injection
2. Choose appropriate service lifetimes
3. Keep interfaces focused
4. Avoid service locator pattern
5. Use factories for complex scenarios
6. Register services in logical groups
7. Validate service registrations at startup

Proper DI implementation leads to more maintainable, testable, and flexible applications.
    `,
    category: ".NET Best Practices",
    date: "2025-09-10",
    readTime: "9 min read",
    author: "Dev Blog"
  }
];

export function getPostById(id: string): Post | undefined {
  return posts.find(post => post.id === id);
}

export function getPostsByCategory(category: string): Post[] {
  if (category === "All") return posts;
  return posts.filter(post => post.category === category);
}

export function searchPosts(query: string): Post[] {
  const lowerQuery = query.toLowerCase();
  return posts.filter(post => 
    post.title.toLowerCase().includes(lowerQuery) ||
    post.excerpt.toLowerCase().includes(lowerQuery) ||
    post.content.toLowerCase().includes(lowerQuery) ||
    post.category.toLowerCase().includes(lowerQuery)
  );
}
