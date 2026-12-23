using System.ComponentModel.DataAnnotations;

namespace AIReactCheesecakeOrdering.Data;

public class Topping
{
    public int Id { get; set; }
    [MaxLength(100)] public string Name { get; set; } = "";
    public decimal Price { get; set; }
}
