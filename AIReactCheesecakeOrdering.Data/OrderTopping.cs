namespace AIReactCheesecakeOrdering.Data;

public class OrderTopping
{
    public int OrderId { get; set; }
    public Order Order { get; set; } = null!;
    public int ToppingId { get; set; }
    public Topping Topping { get; set; } = null!;
    public decimal UnitPrice { get; set; }
}
