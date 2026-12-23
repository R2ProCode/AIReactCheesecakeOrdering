# Cheesecake Factory

A full-stack cheesecake ordering application built with React, TypeScript, ASP.NET Core, Entity Framework Core, and SQL Server.

Customers can customize a cheesecake, preview the price as they make selections, and submit an order for delivery. The order book displays submitted orders and links to individual order details.

## Features

- Welcome page with a flavor menu
- Searchable base flavor selector with flavor-specific photos
- 15 optional toppings and live price calculation
- Customer name, email, quantity, delivery date, and optional special requests
- Form validation and submission feedback
- Order history table and individual order details
- Responsive layouts, hover states, keyboard focus styles, and reduced-motion support
- SQL Server persistence for flavors, toppings, orders, and order toppings

## Technology

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, React Router, CSS |
| Backend | C#, ASP.NET Core Web API, .NET 10 |
| Data | Entity Framework Core, SQL Server |

## Getting started

### Prerequisites

- .NET 10 SDK
- Node.js and npm
- Access to the SQL Server instance configured in the Web project

### Run locally

1. Open the solution `AIReactCheesecakeOrdering.sln` in Visual Studio.
2. Install frontend dependencies if needed. From the solution folder, run

   ```powershell
   npm --prefix AIReactCheesecakeOrdering.Web/ClientApp install
   ```

3. Set `AIReactCheesecakeOrdering.Web` as the startup project and launch its development profile.
4. The Web project starts Vite automatically. Open [http://localhost:3000](http://localhost:3000) if the browser does not open automatically.

The API runs at [http://localhost:5109](http://localhost:5109). Vite proxies requests under `/api` to the API. Both ports must be available.

You can also launch the Web project from the solution folder.

```powershell
dotnet run --project AIReactCheesecakeOrdering.Web
```

### Database

The Web project uses the existing `ConStr` connection string in `AIReactCheesecakeOrdering.Web/appsettings.json`. On startup, EF Core applies pending migrations and seeds the four base flavors and 15 toppings on a new database. The configured SQL Server account needs permission to create and migrate the database on first run.

| Table | Purpose |
| --- | --- |
| `BaseFlavors` | Flavor names, prices, and image paths |
| `Toppings` | Available toppings and their prices |
| `Orders` | Customer information, base flavor, delivery date, quantity, and total |
| `OrderToppings` | Selected toppings and their prices at order time |

## Pricing

Each base flavor costs **$49.99**. Each selected topping adds **$3.95** per cheesecake. The total is calculated as

```text
(base price + sum of topping prices) × quantity
```

The backend calculates the final total from database prices.

## API endpoints

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/base-flavors` | List base flavors |
| GET | `/api/toppings` | List toppings |
| GET | `/api/orders` | List orders |
| GET | `/api/orders/{id}` | Retrieve an order |
| POST | `/api/orders` | Validate and create an order |

## Project structure

```text
AIReactCheesecakeOrdering.Data/
  Migrations/              EF Core migrations
  *Repository.cs           Database access
  AIReactCheesecakeOrderingDataContext.cs
  BaseFlavor.cs
  Topping.cs
  Order.cs
  OrderTopping.cs
AIReactCheesecakeOrdering.Web/
  Controllers/             API controllers
  Models/                  Request models
  ClientApp/
    public/assets/flavors/ Flavor photos
    src/components/        Shared UI components
    src/Pages/             Route pages
    src/Styles/            Styles
```

## Build

```powershell
dotnet build AIReactCheesecakeOrdering.Web/AIReactCheesecakeOrdering.Web.csproj
npm --prefix AIReactCheesecakeOrdering.Web/ClientApp run build
```

The frontend build includes TypeScript checks. Publishing the Web project also builds and includes the frontend.

## Security note

The order book is publicly accessible in this project. Add authentication and server-side authorization before handling real customer information.
