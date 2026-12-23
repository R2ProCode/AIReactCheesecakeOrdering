# Cheesecake Factory

A React and TypeScript ordering site backed by ASP.NET Core and EF Core with SQL Server.

## Run locally

Requirements are .NET 10, Node.js, and a reachable SQL Server instance.

1. Set `ConnectionStrings:ConStr` in `AIReactCheesecakeOrdering.Web/appsettings.json` to your SQL Server connection string. You can also set the PowerShell environment variable `$env:ConnectionStrings__ConStr` for the current terminal.
2. In the Web project's `ClientApp` folder, run `npm install` if dependencies are missing.
3. Start the Web project using its existing development launch profile in Visual Studio, or run `dotnet run --project AIReactCheesecakeOrdering.Web` from the solution folder.
4. The development startup launches `npm run dev` and opens http://localhost:3000.

The API listens on port 5109. The Vite proxy in `ClientApp/vite.config.ts` points to that port. On startup, EF Core applies the included migration and seeds the four flavors and 15 toppings. The SQL login needs permission to create and migrate the database on first run.

## Ordering

Each cheesecake costs $49.99 plus $3.95 per selected topping. Quantity multiplies the per-cheesecake price. The server calculates and stores the total using database prices. The order record also stores the prices used at purchase time.

The supplied flavor photos are in `AIReactCheesecakeOrdering.Web/ClientApp/public/assets/flavors`. Their paths are stored with the base flavors in the database.

The order book is publicly accessible in this sample. Add authentication and authorization before using it with real customer information.

## Build

Run `npm run build` from `ClientApp` for TypeScript checks and a production frontend build. Run `dotnet build AIReactCheesecakeOrdering.Web/AIReactCheesecakeOrdering.Web.csproj` from the solution folder for the backend. `dotnet publish` on the Web project also builds and includes the frontend.
