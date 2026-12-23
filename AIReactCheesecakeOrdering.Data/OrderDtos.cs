namespace AIReactCheesecakeOrdering.Data;

public record OrderToppingDto(int Id, string Name, decimal Price);
public record OrderDto(int Id, string CustomerName, string Email, int BaseFlavorId, string BaseFlavor,
    string ImageUrl, decimal BasePrice, List<OrderToppingDto> Toppings, string? SpecialRequests,
    int Quantity, DateOnly DeliveryDate, decimal Total);
public record NewOrder(string CustomerName, string Email, int BaseFlavorId, int[] ToppingIds,
    string? SpecialRequests, int Quantity, DateOnly DeliveryDate);
