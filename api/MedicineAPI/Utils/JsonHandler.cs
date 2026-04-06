
using System.Collections.Generic;
using System.IO;
using System.Text.Json;

namespace MedicineAPI.Utils
{
    public class JsonHandler
    {
        // Options to make the file look "pretty" (indented)
        private readonly JsonSerializerOptions _options = new JsonSerializerOptions
        {
            WriteIndented = true
        };

        /// <summary>
        /// Method 1: Writes a list of objects to a JSON file.
        /// </summary>
        public void SaveToFile<T>(string filePath, List<T> data)
        {
            string jsonString = JsonSerializer.Serialize(data, _options);
            File.WriteAllText(filePath, jsonString);
        }

        /// <summary>
        /// Method 2: Reads a JSON file and converts it back to a list of objects.
        /// </summary>
        public List<T> LoadFromFile<T>(string filePath)
        {
            // Check if file exists to avoid errors
            if (!File.Exists(filePath))
                return new List<T>();

            string jsonString = File.ReadAllText(filePath);

            // Deserialize and handle potential null result
            return JsonSerializer.Deserialize<List<T>>(jsonString) ?? new List<T>();
        }
    }
}
