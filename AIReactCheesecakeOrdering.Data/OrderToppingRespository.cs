using Microsoft.EntityFrameworkCore;

namespace AIReactCheesecakeOrdering.Data;

public interface IOrderToppingRespository
{
    Task<List<OrderTopping>> CreateSelectionsAsync(int[] ids);
}

public class OrderToppingRespository(AIReactCheesecakeOrderingDataContext db) : IOrderToppingRespository
{
    public async Task<List<OrderTopping>> CreateSelectionsAsync(int[] toppingIds)
    {
        var ids = toppingIds.Distinct().ToArray();
        var toppings = await db.Toppings.AsNoTracking().Where(x => ids.Contains(x.Id)).ToListAsync();
        if (ids.Length != toppingIds.Length || toppings.Count != ids.Length)
            throw new ArgumentException("Choose valid, unique toppings.");
        return toppings.Select(t => new OrderTopping { ToppingId = t.Id, UnitPrice = t.Price }).ToList();
    }
}
