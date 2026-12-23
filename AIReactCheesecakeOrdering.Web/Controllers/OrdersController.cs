using AIReactCheesecakeOrdering.Data;
using AIReactCheesecakeOrdering.Web.Models;
using Microsoft.AspNetCore.Mvc;

namespace AIReactCheesecakeOrdering.Web.Controllers;

[ApiController, Route("api/orders")]
public class OrdersController(IOrderRespository orders) : ControllerBase
{
    [HttpGet] public async Task<IActionResult> Get() => Ok(await orders.GetAllAsync());

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var order = await orders.GetAsync(id);
        return order is null ? NotFound() : Ok(order);
    }

    [HttpPost]
    public async Task<IActionResult> Add(CreateOrderRequest request)
    {
        try
        {
            var order = await orders.CreateAsync(new NewOrder(request.CustomerName, request.Email,
                request.BaseFlavorId, request.ToppingIds, request.SpecialRequests, request.Quantity, request.DeliveryDate!.Value));
            return CreatedAtAction(nameof(GetById), new { id = order.Id }, order);
        }
        catch (ArgumentException ex) { return BadRequest(new { error = ex.Message }); }
    }
}
