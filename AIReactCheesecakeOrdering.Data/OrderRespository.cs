using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;

namespace AIReactCheesecakeOrdering.Data;

public interface IOrderRespository
{
    Task<List<OrderDto>> GetAllAsync();
    Task<OrderDto?> GetAsync(int id);
    Task<OrderDto> CreateAsync(NewOrder request);
}

public class OrderRespository(AIReactCheesecakeOrderingDataContext db, IOrderToppingRespository orderToppings) : IOrderRespository
{
    private static readonly Expression<Func<Order, OrderDto>> Projection = o => new OrderDto(
        o.Id, o.CustomerName, o.Email, o.BaseFlavorId, o.BaseFlavor.Name, o.BaseFlavor.ImageUrl, o.BasePrice,
        o.Toppings.OrderBy(t => t.ToppingId).Select(t => new OrderToppingDto(t.ToppingId, t.Topping.Name, t.UnitPrice)).ToList(),
        o.SpecialRequests, o.Quantity, o.DeliveryDate, o.Total);

    public Task<List<OrderDto>> GetAllAsync() => db.Orders.AsNoTracking()
        .OrderByDescending(o => o.Id).Select(Projection).ToListAsync();
    public Task<OrderDto?> GetAsync(int id) => db.Orders.AsNoTracking()
        .Where(o => o.Id == id).Select(Projection).SingleOrDefaultAsync();

    public async Task<OrderDto> CreateAsync(NewOrder request)
    {
        var flavor = await db.BaseFlavors.SingleOrDefaultAsync(x => x.Id == request.BaseFlavorId)
            ?? throw new ArgumentException("Choose an available base flavor.");
        var toppings = await orderToppings.CreateSelectionsAsync(request.ToppingIds);
        var order = new Order
        {
            CustomerName = request.CustomerName.Trim(), Email = request.Email.Trim(),
            BaseFlavorId = flavor.Id, BasePrice = flavor.Price,
            SpecialRequests = string.IsNullOrWhiteSpace(request.SpecialRequests) ? null : request.SpecialRequests.Trim(),
            Quantity = request.Quantity, DeliveryDate = request.DeliveryDate,
            Total = (flavor.Price + toppings.Sum(t => t.UnitPrice)) * request.Quantity,
            Toppings = toppings
        };
        db.Orders.Add(order);
        await db.SaveChangesAsync();
        return (await GetAsync(order.Id))!;
    }
}
