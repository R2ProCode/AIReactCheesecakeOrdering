using System.ComponentModel.DataAnnotations;

namespace AIReactCheesecakeOrdering.Data;

public class Order
{
    public int Id { get; set; }
    [MaxLength(120)] public string CustomerName { get; set; } = "";
    [MaxLength(254)] public string Email { get; set; } = "";
    public int BaseFlavorId { get; set; }
    public BaseFlavor BaseFlavor { get; set; } = null!;
    public decimal BasePrice { get; set; }
    [MaxLength(2000)] public string? SpecialRequests { get; set; }
    public int Quantity { get; set; }
    public DateOnly DeliveryDate { get; set; }
    public decimal Total { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public List<OrderTopping> Toppings { get; set; } = [];
}
