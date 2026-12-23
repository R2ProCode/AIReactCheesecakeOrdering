using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;
using Microsoft.EntityFrameworkCore;

namespace AIReactCheesecakeOrdering.Data;

public class AIReactCheesecakeOrderingDataContextFactory : IDesignTimeDbContextFactory<AIReactCheesecakeOrderingDataContext>
{
    public AIReactCheesecakeOrderingDataContext CreateDbContext(string[] args)
    {
        var config = new ConfigurationBuilder()
           .SetBasePath(Path.Combine(Directory.GetCurrentDirectory(), 
           $"..{Path.DirectorySeparatorChar}AIReactCheesecakeOrdering.Web"))
           .AddJsonFile("appsettings.json")
           .AddJsonFile("appsettings.local.json", optional: true, reloadOnChange: true).Build();

        var options = new DbContextOptionsBuilder<AIReactCheesecakeOrderingDataContext>()
            .UseSqlServer(config.GetConnectionString("ConStr") ?? throw new InvalidOperationException("Missing ConStr connection string.")).Options;
        return new AIReactCheesecakeOrderingDataContext(options);
    }
}
