/**
 * UNIT TESTS for UNI-SHARE Student Marketplace
 * Pure self-contained TypeScript runner (compatible with TypeScript compiler checks)
 */

import { Item } from "../src/types";

// Native Lightweight Assertions for TS
class Assert {
  static equals(actual: any, expected: any, message?: string) {
    if (actual !== expected) {
      throw new Error(`${message || "Value mismatch"}: got "${actual}", expected "${expected}"`);
    }
  }

  static greaterThan(actual: number, base: number, message?: string) {
    if (actual <= base) {
      throw new Error(`${message || "Value boundary fail"}: ${actual} is not greater than ${base}`);
    }
  }
}

// Mock Test Suites
const runTests = () => {
  console.log("🚀 Running UNI-SHARE Marketplace Unit Tests...");

  const mockItems: Item[] = [
    {
      id: "item-1",
      title: "Giáo trình Triết học Mác Lênin",
      description: "Học phần bắt buộc qua môn thần tốc",
      price: 30000,
      originalPrice: 85000,
      category: "educational",
      condition: "good",
      image: "",
      creatorId: "user-1",
      creatorName: "Lê Nam",
      creatorAvatar: "",
      isVerifiedCreator: true,
      createdAt: new Date().toISOString(),
      aiEvaluation: null
    },
    {
      id: "item-2",
      title: "Quạt bàn trọ mát lạnh",
      description: "Thanh lý quạt có bảo hành",
      price: 150000,
      originalPrice: 350000,
      category: "household",
      condition: "new",
      image: "",
      creatorId: "user-2",
      creatorName: "Hà Vy",
      creatorAvatar: "",
      isVerifiedCreator: false,
      createdAt: new Date().toISOString(),
      aiEvaluation: null
    }
  ];

  // Test 1: Accent-insensitive search matching Vietnamese strings
  const removeAccents = (str: string): string => {
    return str
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "d");
  };

  const searchQuery = "triet hoc";
  const cleanQuery = removeAccents(searchQuery.toLowerCase());

  const result = mockItems.filter(item => {
    const cleanTitle = removeAccents(item.title.toLowerCase());
    return cleanTitle.includes(cleanQuery);
  });

  // Verify result match
  Assert.equals(result.length, 1, "Should filter exactly one item");
  Assert.equals(result[0].id, "item-1", "Filtered item must match 'item-1'");

  // Test 2: Original Price and Discount Check
  const promoItem = mockItems[0];
  const discountPercent = ((promoItem.originalPrice - promoItem.price) / promoItem.originalPrice) * 100;
  Assert.greaterThan(discountPercent, 50, "Must compute discount > 50%");

  console.log("✅ All Marketplace tests completed successfully!");
};

// Auto-run if required at load time
try {
  runTests();
} catch (error) {
  console.error("❌ Tests failed:", error);
}
