using MedicineAPI.Utils;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Text.Json;

namespace MedicineAPI.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class MedicineController : ControllerBase
    {
        private JsonHandler _jsonHandler { get; set; }
        string filePath = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "data.json");

        public MedicineController(JsonHandler jsonHandler)
        {
            _jsonHandler = jsonHandler;
        }
        [HttpGet(Name = "GetMedicine")]
        public async Task<IEnumerable<Medicine>> Get()
        {          

            return _jsonHandler.LoadFromFile<Medicine>(filePath);
        }

        [HttpPost(Name = "PostMedicine")]
        public async Task<IEnumerable<Medicine>> Post(Medicine medicine)
        {
            var fileData = _jsonHandler.LoadFromFile<Medicine>(filePath);
            var data = fileData.Where(x => x.Name == medicine.Name);
            if (data.Any())
            {
                fileData.RemoveAll(x => x.Name == medicine.Name);
            }
            fileData.AddRange(medicine);
            _jsonHandler.SaveToFile<Medicine>(filePath, fileData);
            return fileData;
        }
    }
}
