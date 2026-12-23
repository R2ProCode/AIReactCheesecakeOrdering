using Microsoft.EntityFrameworkCore;

namespace AIReactCheesecakeOrdering.Data;

public interface IBaseFlavorRespository
{
    Task<List<BaseFlavor>> GetAllAsync();
}

public class BaseFlavorRespository(AIReactCheesecakeOrderingDataContext db) : IBaseFlavorRespository
{
    public Task<List<BaseFlavor>> GetAllAsync() => db.BaseFlavors.AsNoTracking().OrderBy(x => x.Id).ToListAsync();
}
