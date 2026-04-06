using System.ComponentModel.DataAnnotations;

namespace MedicineAPI
{
    public class Medicine
    {
        [Key]
        public int Id { get; set; }
        public string Name { get; set; }
        public string Note { get; set; }
        public DateTime ExpiryDate { get; set; }
        public int Quantity { get; set; }
        public double Price { get; set; }
        public string Brand { get; set; }
    }
}
