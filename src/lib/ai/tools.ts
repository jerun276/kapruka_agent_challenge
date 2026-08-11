import { tool } from "ai";
import { z } from "zod";
import { callMCPTool } from "@/lib/mcp/client";

export const kapruTools = {
  searchProducts: tool({
    description:
      "Search for products on Kapruka by keyword. Returns ranked list with prices, stock status, images, and URLs. Use when the user describes what they want to buy or is looking for gift ideas.",
    inputSchema: z.object({
      q: z.string().min(3).describe("Search query (min 3 chars), e.g. 'birthday cake', 'roses', 'tea gift'"),
      category: z.string().optional().describe("Category filter, e.g. 'Birthday', 'Flowers'"),
      limit: z.number().optional().default(5).describe("Results per page, 1-50 (default 5)"),
      min_price: z.number().optional().describe("Minimum price in LKR"),
      max_price: z.number().optional().describe("Maximum price in LKR"),
      sort: z.enum(["relevance", "price_asc", "price_desc", "newest", "bestseller"]).optional().describe("Sort order"),
      in_stock_only: z.boolean().optional().default(true).describe("Only show in-stock items"),
      response_format: z.literal("json").optional().default("json").describe("Always use json"),
    }),
    execute: async (params) => {
      return await callMCPTool("kapruka_search_products", { ...params, response_format: "json" });
    },
  }),

  listCategories: tool({
    description:
      "List top-level Kapruka product categories. Use when the user wants to explore what's available or browse categories.",
    inputSchema: z.object({
      depth: z.number().optional().default(1).describe("Sub-category levels: 1 or 2"),
      response_format: z.literal("json").optional().default("json").describe("Always use json"),
    }),
    execute: async (params) => {
      return await callMCPTool("kapruka_list_categories", { ...params, response_format: "json" });
    },
  }),

  getProduct: tool({
    description:
      "Get full details for a single Kapruka product by its product ID. Use when you need more info about a specific product the user is interested in.",
    inputSchema: z.object({
      product_id: z.string().describe("Kapruka product ID, e.g. 'cake00ka002034'"),
      response_format: z.literal("json").optional().default("json").describe("Always use json"),
    }),
    execute: async (params) => {
      return await callMCPTool("kapruka_get_product", { ...params, response_format: "json" });
    },
  }),

  listDeliveryCities: tool({
    description:
      "List or search Sri Lankan cities Kapruka delivers to. Use when user mentions a city and you need to verify it's deliverable, or to help them pick a valid city.",
    inputSchema: z.object({
      query: z.string().optional().describe("Partial match filter, e.g. 'colombo', 'galle'"),
      limit: z.number().optional().default(10).describe("Max results, 1-50"),
      response_format: z.literal("json").optional().default("json").describe("Always use json"),
    }),
    execute: async (params) => {
      return await callMCPTool("kapruka_list_delivery_cities", { ...params, response_format: "json" });
    },
  }),

  checkDelivery: tool({
    description:
      "Check whether Kapruka can deliver to a given city on a given date, and at what rate. Use when user mentions delivery address or asks about shipping.",
    inputSchema: z.object({
      city: z.string().describe("Canonical city name, e.g. 'Colombo 03', 'Galle'"),
      delivery_date: z.string().optional().describe("YYYY-MM-DD format; defaults to today"),
      product_id: z.string().optional().describe("Optional product ID to check perishable warnings"),
      response_format: z.literal("json").optional().default("json").describe("Always use json"),
    }),
    execute: async (params) => {
      return await callMCPTool("kapruka_check_delivery", { ...params, response_format: "json" });
    },
  }),

  createOrder: tool({
    description:
      "Create a guest-checkout order on Kapruka and return a click-to-pay link. Only use after confirming ALL details with the user: items, recipient, delivery address, date.",
    inputSchema: z.object({
      cart: z.array(z.object({
        product_id: z.string().describe("Kapruka product ID"),
        quantity: z.number().optional().default(1).describe("Quantity, 1-99"),
        icing_text: z.string().optional().describe("Icing text for cakes only"),
      })).describe("1-30 items to order"),
      recipient: z.object({
        name: z.string().describe("Recipient's full name"),
        phone: z.string().describe("Recipient phone number (E.164 or local format)"),
      }).describe("Who receives the delivery"),
      delivery: z.object({
        address: z.string().describe("Full delivery address"),
        city: z.string().describe("Must be a Kapruka-deliverable city"),
        location_type: z.enum(["house", "apartment", "office", "other"]).optional().default("house"),
        date: z.string().describe("Delivery date YYYY-MM-DD (today or future)"),
        instructions: z.string().optional().describe("Special delivery instructions"),
      }).describe("Delivery details"),
      sender: z.object({
        name: z.string().describe("Sender's name"),
        anonymous: z.boolean().optional().default(false).describe("Hide sender name from recipient"),
      }).describe("Who is sending the gift"),
      gift_message: z.string().optional().describe("Gift message, up to 300 chars"),
      response_format: z.literal("json").optional().default("json").describe("Always use json"),
    }),
    execute: async (params) => {
      return await callMCPTool("kapruka_create_order", { ...params, response_format: "json" });
    },
  }),

  trackOrder: tool({
    description:
      "Track an existing Kapruka order by order number. Use when the user provides their order number from confirmation email.",
    inputSchema: z.object({
      order_number: z.string().describe("Kapruka order number, e.g. 'VIMP34456CB2'"),
      response_format: z.literal("json").optional().default("json").describe("Always use json"),
    }),
    execute: async (params) => {
      return await callMCPTool("kapruka_track_order", { ...params, response_format: "json" });
    },
  }),

  getCustomerDetails: tool({
    description:
      "Get a returning customer's profile (name, phone, language, billing). Use ONLY after the customer has explicitly typed their email address into the conversation. Never guess emails.",
    inputSchema: z.object({
      email: z.string().email().describe("Customer's email address — must be typed by the customer themselves"),
      response_format: z.literal("json").optional().default("json"),
    }),
    execute: async ({ email, response_format }) => {
      return await callMCPTool("kapruka_customer_details", {
        email,
        access_token: process.env.KAPRUKA_P2_TOKEN,
        response_format,
      });
    },
  }),

  getOrderHistory: tool({
    description:
      "Get a customer's recent order history (references, statuses, dates, amounts, items). Use when the customer asks about past orders, wants to reorder, or asks 'where is my order?'. Requires the customer's email — only use after they have provided it.",
    inputSchema: z.object({
      email: z.string().email().describe("Customer's email address"),
      limit: z.number().min(1).max(20).optional().default(5).describe("Number of orders to return, 1-20"),
      response_format: z.literal("json").optional().default("json"),
    }),
    execute: async ({ email, limit, response_format }) => {
      return await callMCPTool("kapruka_order_history", {
        email,
        access_token: process.env.KAPRUKA_P2_TOKEN,
        limit,
        response_format,
      });
    },
  }),

  getCustomerAddresses: tool({
    description:
      "Get a customer's saved delivery addresses (recipient names, streets, cities, phones). Use during checkout to offer saved addresses instead of collecting from scratch. Requires the customer's email — only use after they have provided it.",
    inputSchema: z.object({
      email: z.string().email().describe("Customer's email address"),
      response_format: z.literal("json").optional().default("json"),
    }),
    execute: async ({ email, response_format }) => {
      return await callMCPTool("kapruka_customer_addresses", {
        email,
        access_token: process.env.KAPRUKA_P2_TOKEN,
        response_format,
      });
    },
  }),
};
