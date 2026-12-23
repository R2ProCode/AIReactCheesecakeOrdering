using System.ComponentModel.DataAnnotations;

namespace AIReactCheesecakeOrdering.Web.Models;

public class CreateOrderRequest : IValidatableObject
{
    [Required, StringLength(120)] public string CustomerName { get; set; } = "";
    [Required, EmailAddress, StringLength(254)] public string Email { get; set; } = "";
    [Range(1, int.MaxValue)] public int BaseFlavorId { get; set; }
    [Required] public int[] ToppingIds { get; set; } = [];
    [StringLength(2000)] public string? SpecialRequests { get; set; }
    [Range(1, 100)] public int Quantity { get; set; }
    [Required] public DateOnly? DeliveryDate { get; set; }

    public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
    {
        if (DeliveryDate.HasValue && DeliveryDate.Value < DateOnly.FromDateTime(DateTime.Today))
            yield return new ValidationResult("Delivery date cannot be in the past.", [nameof(DeliveryDate)]);
        if (string.IsNullOrWhiteSpace(CustomerName))
            yield return new ValidationResult("Enter your name.", [nameof(CustomerName)]);
    }
}
