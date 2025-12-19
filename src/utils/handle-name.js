// src/utils/handle-name.js

// ✅ Hàm chia tên dài thành 2 dòng để hiển thị gọn trong ảnh
export function hanldeNameUser(name = "Người dùng") {
  if (typeof name !== "string" || name.trim() === "") return ["Người dùng"];
  
  // Tách tên thành các từ
  const parts = name.trim().split(" ");
  
  if (parts.length <= 2) return [name];
  
  const half = Math.ceil(parts.length / 2);
  const line1 = parts.slice(0, half).join(" ");
  const line2 = parts.slice(half).join(" ");
  
  return [line1, line2];
}
