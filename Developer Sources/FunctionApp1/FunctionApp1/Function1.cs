using System;
using System.IO;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Azure.WebJobs;
using Microsoft.Azure.WebJobs.Extensions.Http;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;
using Newtonsoft.Json;

namespace FunctionApp1
{
    public static class Function1
    {
        [FunctionName("Function1")]
        public static async Task<IActionResult> Run(
            [HttpTrigger(AuthorizationLevel.Anonymous, "get", "post", Route = null)] HttpRequest req,
            ILogger log)
        {
            log.LogInformation("Color Function Requested");

            string colorValueGet = req.Query["colorValue"];

            string requestBody = await new StreamReader(req.Body).ReadToEndAsync();
            dynamic data = JsonConvert.DeserializeObject(requestBody);
            string colorValuePost = data?.colorValue;

            string colorValue = colorValueGet ?? colorValuePost;

            string response = "yellow";
            if (String.IsNullOrEmpty(colorValue)) return new BadRequestObjectResult(response);
            else if (colorValue == "1") response = "red";
            else if (colorValue == "2") response = "blue";
            else if (colorValue == "3") response = "green";
            else response = "black";
            return new OkObjectResult(response);
        }
    }
}
