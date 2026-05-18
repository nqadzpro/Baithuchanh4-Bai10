function checkDiscount(userRole, voucherCode, orderTotal)
{
    return userRole === "ADMIN" ? "ADMIN: Giảm giá đặc biệt 50%" 
    : userRole === "VIP" && voucherCode === true && orderTotal >=500 ? "VIP: giảm giá 30%"
    : userRole === "VIP" && voucherCode !== true ? "VIP: Cần có mã Voucher hợp lệ" 
    : userRole === "VIP" && voucherCode === true && orderTotal < 500 ? "VIP: Đơn hàng chưa đủ 500k để giảm giá"
    : userRole !== "VIP" && orderTotal >=1000 ? "Member: Đơn hàng lớn, giảm giá 10%" 
    : userRole !== "VIP" && orderTotal < 1000 ? "Khách hàng thường: Không có giảm giá"
    : "Không xác định";
}
console.log("Test 1:", checkDiscount("VIP", true, 600));
console.log("Test 2:", checkDiscount("VIP", 1, 600));
console.log("Test 3:", checkDiscount("VIP", 0, 600));
console.log("Test 4:", checkDiscount("VIP", null, 600));
console.log("Test 5:", checkDiscount("ADMIN"));
console.log("Test 6:", checkDiscount("MEMBER", false, 1000));