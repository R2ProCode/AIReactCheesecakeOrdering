using System.ComponentModel.DataAnnotations;

namespace AIReactCheesecakeOrdering.Data;

public class BaseFlavor
{
    public int Id { get; set; }
    [MaxLength(80)] public string Name { get; set; } = "";
    public decimal Price { get; set; }
    [MaxLength(300)] public string ImageUrl { get; set; } = "";
}
