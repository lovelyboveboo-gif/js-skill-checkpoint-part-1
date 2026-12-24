// Question #5
/*
สมมุติว่ามี Variable products ที่บรรจุข้อมูลสินค้าในตะกร้าสินค้า 
และ Variable promotionCode ที่บรรจุ String โค้ดส่วนลด

const products = [
    {
        name: 'เสื้อยืด',
        price: 10,
        quantity: 2
    },
    {
        name: 'กางเกงยีนส์',
        price: 5,
        quantity: 3
    },
    {
        name: 'เสื้อเชิ้ต',
        price: 10,
        quantity: 5
    }
];

const promotionCode = "";

ให้เขียนฟังก์ชันชื่อ calculateTotalPrice ที่รับ products และ promotionCode เป็น Argument
โดยที่ฟังก์ชันจะ Return ผลลัพธ์ออกมาเป็นมูลค่ารวมของจำนวนสินค้าทั้งหมดในตะกร้าสินค้า 
โดยที่จะต้องสามารถคำนวนมูลค่าพร้อมโค้ดส่วนลดได้ตามเงื่อนไขต่อไปนี้

โค้ดส่วนลด
1. "SALE20" = ลด 20% จากมูลค่ารวมของสินค้าในตะกร้า
2. "SALE50" = ลด 50% จากมูลค่ารวมของสินค้าในตะกร้า
3. ไม่มี = ไม่ได้รับส่วนลด

ตัวอย่างเช่น
    ถ้า promotionCode มีค่าเป็น "" ฟังก์ชันจะ Return ค่า 85
    ถ้า promotionCode มีค่าเป็น "SALE20" ฟังก์ชันจะ Return ค่า 68
    ถ้า promotionCode มีค่าเป็น "SALE50" ฟังก์ชันจะ Return ค่า 42.5
*/

const products = [
  {
    name: "เสื้อยืด",
    price: 10,
    quantity: 2,
  },
  {
    name: "กางเกงยีนส์",
    price: 5,
    quantity: 3,
  },
  {
    name: "เสื้อเชิ้ต",
    price: 10,
    quantity: 5,
  },
];

const promotionCode = "";
// เริ่มเขียนโค้ดตรงนี้

// 1. สร้าง function ก่อน ชื่อ calculateTotalPrice โจทย์บอกให้รับ 2 ตัว ก็ใส่ไป 2 ตัว✅
function calculateTotalPrice(products, promotionCode) {
  // 2. ทำตัวแปรไว้เก็บราคารวม เริ่มที่ 0 เพราะยังไม่ได้บวกอะไรเลย✅
  // ต้องใช้ let นะ ถ้าใช้ const แล้วมันเปลี่ยนค่าไม่ได้
  let totalPrice = 0;

  // 3. วนดูของทีละอัน เอาราคาคูณจำนวน แล้วบวกเพิ่มเข้าไปเรื่อย ๆ✅
  // += คือเอาของเดิมมาบวกเพิ่ม
  // ลองคิดเอง (10*2)= 20 + (5*3)= 15 + (10*5)= 50 = 85 ตรงกับโจทย์แล้ว เย้
  for (let i = 0; i < products.length; i++) {
    totalPrice += products[i].price * products[i].quantity;
  }

  // 4. เช็กว่าใส่โค้ดอะไรมา✅
  if (promotionCode === "SALE20") {
    // ลด 20% ก็คือเหลือจ่าย 80% เลยคูณ 0.8 (ตอนแรกนึกว่าต้องคูณ 0.2)
    return totalPrice * 0.8;
  } else if (promotionCode === "SALE50") {
    // ลด 50% ก็คือจ่ายครึ่งเดียว
    return totalPrice * 0.5;
  } else {
    // ไม่มีโค้ดก็จ่ายเต็มไป
    return totalPrice;
  }
}

// 5. ลองเรียกดูว่าได้ตรงกับโจทย์ไหม✅ ตรงหมดเลย
console.log(calculateTotalPrice(products, promotionCode)); // 85
console.log(calculateTotalPrice(products, "SALE20")); // 68
console.log(calculateTotalPrice(products, "SALE50")); // 42.5
