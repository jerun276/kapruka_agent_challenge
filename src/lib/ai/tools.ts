import { tool } from "ai";
import { z } from "zod";
import { callMCPTool } from "@/lib/mcp/client";

export const kapruTools = {
  searchProducts: tool({
    description:
      "Search the Kapruka catalog for products. Use when the user describes what they want to buy or is looking for gift ideas.",
    inputSchema: z.object({
      query: z.string().describe("Search query describing the product or gift"),
      category: z.string().optional().describe("Optional category filter"),
      maxPrice: z.number().optional().describe("Maximum price in LKR"),
      minPrice: z.number().optional().describe("Minimum price in LKR"),
    }),
    execute: async ({ query, category, maxPrice, minPrice }) => {
      const args: Record<string, unknown> = { query };
      if (category) args.category = category;
      if (maxPrice) args.maxPrice = maxPrice;
      if (minPrice) args.minPrice = minPrice;
      return await callMCPTool("search_products", args);
    },
  }),

  browseCategories: tool({
    description:
      "Browse available product categories on Kapruka. Use when the user wants to explore what's available.",
    inputSchema: z.object({
      parentCategory: z
        .string()
        .optional()
        .describe("Parent category to browse subcategories of"),
    }),
    execute: async ({ parentCategory }) => {
      const args: Record<string, unknown> = {};
      if (parentCategory) args.parentCategory = parentCategory;
      return await callMCPTool("browse_categories", args);
    },
  }),

  getDeliveryQuote: tool({
    description:
      "Get a delivery quote for an address in Sri Lanka. Use when the user mentions a delivery address or asks about shipping.",
    inputSchema: z.object({
      city: z.string().describe("Delivery city"),
      district: z.string().describe("Delivery district"),
      productIds: z
        .array(z.string())
        .describe("Product IDs to deliver"),
    }),
    execute: async ({ city, district, productIds }) => {
      return await callMCPTool("get_delivery_quote", {
        city,
        district,
        productIds,
      });
    },
  }),

  createOrder: tool({
    description:
      "Create a guest checkout order on Kapruka. Only use after the user has confirmed all details: items, delivery address, date, and optional gift message.",
    inputSchema: z.object({
      items: z
        .array(
          z.object({
            productId: z.string(),
            quantity: z.number(),
          })
        )
        .describe("Items to order"),
      recipientName: z.string().describe("Recipient's full name"),
      address: z.string().describe("Full delivery address"),
      city: z.string().describe("Delivery city"),
      district: z.string().describe("Delivery district"),
      deliveryDate: z.string().optional().describe("Preferred delivery date (YYYY-MM-DD)"),
      giftMessage: z.string().optional().describe("Optional gift message"),
      senderName: z.string().optional().describe("Sender's name"),
    }),
    execute: async (args) => {
      return await callMCPTool("create_order", args);
    },
  }),

  trackOrder: tool({
    description:
      "Track an existing Kapruka order. Use when the user provides an order ID.",
    inputSchema: z.object({
      orderId: z.string().describe("The Kapruka order ID to track"),
    }),
    execute: async ({ orderId }) => {
      return await callMCPTool("track_order", { orderId });
    },
  }),
};
