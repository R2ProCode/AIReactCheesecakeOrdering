using Microsoft.EntityFrameworkCore;

namespace AIReactCheesecakeOrdering.Data;

public class AIReactCheesecakeOrderingDataContext(DbContextOptions<AIReactCheesecakeOrderingDataContext> options) : DbContext(options)
{
    public DbSet<BaseFlavor> BaseFlavors { get; set; }
    public DbSet<Topping> Toppings { get; set; }
    public DbSet<Order> Orders { get; set; }
    public DbSet<OrderTopping> OrderToppings { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<BaseFlavor>().Property(x => x.Price).HasPrecision(10, 2);
        modelBuilder.Entity<Topping>().Property(x => x.Price).HasPrecision(10, 2);
        modelBuilder.Entity<Order>().Property(x => x.BasePrice).HasPrecision(10, 2);
        modelBuilder.Entity<Order>().Property(x => x.Total).HasPrecision(12, 2);
        modelBuilder.Entity<OrderTopping>().Property(x => x.UnitPrice).HasPrecision(10, 2);
        modelBuilder.Entity<OrderTopping>().HasKey(x => new { x.OrderId, x.ToppingId });
        modelBuilder.Entity<OrderTopping>().HasOne(x => x.Order).WithMany(x => x.Toppings)
            .HasForeignKey(x => x.OrderId).OnDelete(DeleteBehavior.Cascade);
        modelBuilder.Entity<OrderTopping>().HasOne(x => x.Topping).WithMany()
            .HasForeignKey(x => x.ToppingId).OnDelete(DeleteBehavior.Restrict);
        modelBuilder.Entity<Order>().HasOne(x => x.BaseFlavor).WithMany()
            .HasForeignKey(x => x.BaseFlavorId).OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<BaseFlavor>().HasData(
            new BaseFlavor { Id = 1, Name = "Classic", Price = 49.99m, ImageUrl = "/assets/flavors/classic.jpg" },
            new BaseFlavor { Id = 2, Name = "Chocolate", Price = 49.99m, ImageUrl = "/assets/flavors/chocolate.jpg" },
            new BaseFlavor { Id = 3, Name = "Red Velvet", Price = 49.99m, ImageUrl = "/assets/flavors/red-velvet.jpg" },
            new BaseFlavor { Id = 4, Name = "Brownie", Price = 49.99m, ImageUrl = "/assets/flavors/brownie.jpg" });

        string[] names = ["Chocolate Chips", "Caramel Drizzle", "Whipped Cream", "Pecans", "Almonds",
            "Toasted Coconut", "Graham Cracker Crumble", "Cookie Dough", "Mint Chocolate Chips",
            "Caramelized Bananas", "Rainbow Sprinkles", "Powdered Sugar", "White Chocolate Shavings",
            "Peanut Butter Drizzle", "Dark Chocolate Drizzle"];
        modelBuilder.Entity<Topping>().HasData(names.Select((name, index) =>
            new Topping { Id = index + 1, Name = name, Price = 3.95m }));
    }
}
