using AIReactCheesecakeOrdering.Data;
using Microsoft.AspNetCore.Mvc;

namespace AIReactCheesecakeOrdering.Web.Controllers;

[ApiController, Route("api/toppings")]
public class ToppingsController(IToppingRespository catalog) : ControllerBase
{
    [HttpGet] public async Task<IActionResult> Get() => Ok(await catalog.GetAllAsync());
}
