using Microsoft.EntityFrameworkCore;

namespace AIReactCheesecakeOrdering.Data;

public interface IToppingRespository
{
    Task<List<Topping>> GetAllAsync();
}

public class ToppingRespository(AIReactCheesecakeOrderingDataContext db) : IToppingRespository
{
    public Task<List<Topping>> GetAllAsync() => db.Toppings.AsNoTracking().OrderBy(x => x.Id).ToListAsync();
}
