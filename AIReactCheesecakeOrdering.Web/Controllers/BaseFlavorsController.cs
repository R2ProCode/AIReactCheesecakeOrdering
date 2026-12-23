using AIReactCheesecakeOrdering.Data;
using Microsoft.AspNetCore.Mvc;

namespace AIReactCheesecakeOrdering.Web.Controllers;

[ApiController, Route("api/base-flavors")]
public class BaseFlavorsController(IBaseFlavorRespository catalog) : ControllerBase
{
    [HttpGet] public async Task<IActionResult> Get() => Ok(await catalog.GetAllAsync());
}
