using AIReactCheesecakeOrdering.Data;
using Microsoft.EntityFrameworkCore;

namespace AIReactCheesecakeOrdering.Web;

public class Program
{
    public static void Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);
        builder.Services.AddControllers();
        builder.Services.AddDbContext<AIReactCheesecakeOrderingDataContext>(options =>
            options.UseSqlServer(builder.Configuration.GetConnectionString("ConStr") ?? throw new InvalidOperationException("Missing ConStr connection string.")));
        builder.Services.AddScoped<IBaseFlavorRespository, BaseFlavorRespository>();
        builder.Services.AddScoped<IToppingRespository, ToppingRespository>();
        builder.Services.AddScoped<IOrderToppingRespository, OrderToppingRespository>();
        builder.Services.AddScoped<IOrderRespository, OrderRespository>();
        var app = builder.Build();

        using (var scope = app.Services.CreateScope())
            scope.ServiceProvider.GetRequiredService<AIReactCheesecakeOrderingDataContext>().Database.Migrate();

        if (!app.Environment.IsDevelopment()) app.UseHsts();
        app.UseStaticFiles();
        if (app.Environment.IsDevelopment())
        {
            var psi = new System.Diagnostics.ProcessStartInfo
            {
                FileName = "npm",
                Arguments = "run dev",
                WorkingDirectory = Path.Combine(app.Environment.ContentRootPath, "ClientApp"),
                UseShellExecute = true
            };
            var spaProcess = System.Diagnostics.Process.Start(psi);
            app.Lifetime.ApplicationStopping.Register(() =>
            {
                if (spaProcess is { HasExited: false })
                    spaProcess.Kill(true);
            });
        }
        app.MapControllers();
        app.MapFallbackToFile("index.html");
        app.Run();
    }
}
