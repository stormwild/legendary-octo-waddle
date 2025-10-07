export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <article className="py-20 sm:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <header className="mb-16 text-center">
            <h1 className="text-4xl sm:text-5xl font-medium tracking-tight mb-6">
              About DevBlog
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Sharing practical knowledge about modern software development
            </p>
          </header>

          <div className="space-y-8 text-base leading-relaxed">
            <section>
              <h2 className="text-2xl font-medium tracking-tight mb-4">Who We Are</h2>
              <p className="text-muted-foreground mb-4">
                DevBlog is a technical blog focused on .NET development, microservices architecture, 
                and cloud infrastructure. We share practical insights, best practices, and real-world 
                experiences from building scalable applications.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium tracking-tight mb-4">What We Cover</h2>
              <div className="space-y-4 text-muted-foreground">
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-2">Web API Development</h3>
                  <p>
                    Building robust RESTful APIs with ASP.NET Core, including authentication, 
                    validation, error handling, and API versioning strategies.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-2">Microservices Architecture</h3>
                  <p>
                    Designing and implementing microservices using .NET, covering communication 
                    patterns, service discovery, resilience, and distributed transactions.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-2">Azure DevOps</h3>
                  <p>
                    Creating efficient CI/CD pipelines, implementing infrastructure as code, 
                    and automating deployment workflows for .NET applications.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-2">AWS Infrastructure</h3>
                  <p>
                    Deploying and managing .NET applications on AWS using EKS, ECR, and other 
                    cloud services for scalable, production-ready systems.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-foreground mb-2">.NET Best Practices</h3>
                  <p>
                    Exploring design patterns, dependency injection, testing strategies, and 
                    code organization techniques for maintainable applications.
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-medium tracking-tight mb-4">Our Approach</h2>
              <p className="text-muted-foreground mb-4">
                We believe in learning by doing. Every article includes practical code examples, 
                real-world scenarios, and actionable insights you can apply immediately to your projects.
              </p>
              <p className="text-muted-foreground">
                Our content is written by developers, for developers. We focus on clarity, depth, 
                and practical value over buzzwords and hype.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-medium tracking-tight mb-4">Tech Stack</h2>
              <p className="text-muted-foreground mb-4">
                The technologies and tools we frequently work with and write about:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>C# and .NET 8+</li>
                <li>ASP.NET Core Web API</li>
                <li>Entity Framework Core</li>
                <li>Docker and Kubernetes</li>
                <li>Azure DevOps and GitHub Actions</li>
                <li>AWS (EKS, ECR, RDS, S3)</li>
                <li>PostgreSQL and SQL Server</li>
                <li>RabbitMQ and Azure Service Bus</li>
                <li>Redis for caching</li>
              </ul>
            </section>

            <section className="pt-8 border-t border-border/40">
              <p className="text-muted-foreground text-center">
                Have questions or suggestions? We'd love to hear from you.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
