export const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "E-Commerce Demo API",
    description:
      "REST API for the e-commerce demo application. Proxies DummyJSON for product data.",
    version: "1.0.0",
  },
  servers: [
    {
      url: "https://ecomm-dummy.vercel.zone",
      description: "Production",
    },
    {
      url: "http://localhost:3000",
      description: "Local development",
    },
  ],
  tags: [
    { name: "Products", description: "Product operations" },
    { name: "Categories", description: "Category operations" },
  ],
  paths: {
    "/api/products": {
      get: {
        tags: ["Products"],
        summary: "List products",
        description: "Get a paginated list of products with optional sorting",
        parameters: [
          {
            name: "limit",
            in: "query",
            description: "Number of products to return (1-100)",
            schema: { type: "integer", default: 30, minimum: 1, maximum: 100 },
          },
          {
            name: "skip",
            in: "query",
            description: "Number of products to skip for pagination",
            schema: { type: "integer", default: 0, minimum: 0 },
          },
          {
            name: "sortBy",
            in: "query",
            description: "Field to sort by",
            schema: {
              type: "string",
              enum: ["price", "rating", "title", "id"],
            },
          },
          {
            name: "order",
            in: "query",
            description: "Sort order",
            schema: { type: "string", enum: ["asc", "desc"], default: "asc" },
          },
        ],
        responses: {
          "200": {
            description: "List of products",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProductsResponse" },
              },
            },
          },
          "400": {
            description: "Invalid parameters",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/products/{id}": {
      get: {
        tags: ["Products"],
        summary: "Get product by ID",
        description: "Get detailed information about a specific product",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            description: "Product ID",
            schema: { type: "integer", minimum: 1 },
          },
        ],
        responses: {
          "200": {
            description: "Product details",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/SingleProductResponse" },
              },
            },
          },
          "400": {
            description: "Invalid product ID",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
          "404": {
            description: "Product not found",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/products/search": {
      get: {
        tags: ["Products"],
        summary: "Search products",
        description: "Search products by query string",
        parameters: [
          {
            name: "q",
            in: "query",
            required: true,
            description: "Search query",
            schema: { type: "string", minLength: 1 },
          },
          {
            name: "limit",
            in: "query",
            description: "Number of results to return",
            schema: { type: "integer", default: 30, minimum: 1, maximum: 100 },
          },
          {
            name: "skip",
            in: "query",
            description: "Number of results to skip",
            schema: { type: "integer", default: 0, minimum: 0 },
          },
        ],
        responses: {
          "200": {
            description: "Search results",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProductsResponse" },
              },
            },
          },
          "400": {
            description: "Missing or invalid query parameter",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
    "/api/categories": {
      get: {
        tags: ["Categories"],
        summary: "List categories",
        description: "Get all available product categories",
        responses: {
          "200": {
            description: "List of categories",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/CategoriesResponse" },
              },
            },
          },
        },
      },
    },
    "/api/categories/{slug}/products": {
      get: {
        tags: ["Categories"],
        summary: "Get products by category",
        description: "Get all products in a specific category",
        parameters: [
          {
            name: "slug",
            in: "path",
            required: true,
            description: "Category slug (e.g., smartphones, laptops)",
            schema: { type: "string" },
          },
          {
            name: "limit",
            in: "query",
            description: "Number of products to return",
            schema: { type: "integer", default: 30, minimum: 1, maximum: 100 },
          },
          {
            name: "skip",
            in: "query",
            description: "Number of products to skip",
            schema: { type: "integer", default: 0, minimum: 0 },
          },
        ],
        responses: {
          "200": {
            description: "Products in category",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ProductsResponse" },
              },
            },
          },
          "404": {
            description: "Category not found",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      Product: {
        type: "object",
        properties: {
          id: { type: "integer", example: 1 },
          title: { type: "string", example: "iPhone 15 Pro" },
          description: { type: "string" },
          category: { type: "string", example: "smartphones" },
          price: { type: "number", example: 999.99 },
          discountPercentage: { type: "number", example: 10.5 },
          rating: { type: "number", example: 4.5 },
          stock: { type: "integer", example: 50 },
          brand: { type: "string", example: "Apple" },
          sku: { type: "string" },
          thumbnail: { type: "string", format: "uri" },
          images: {
            type: "array",
            items: { type: "string", format: "uri" },
          },
          tags: {
            type: "array",
            items: { type: "string" },
          },
        },
      },
      Category: {
        type: "object",
        properties: {
          slug: { type: "string", example: "smartphones" },
          name: { type: "string", example: "Smartphones" },
        },
      },
      Meta: {
        type: "object",
        properties: {
          total: { type: "integer", example: 100 },
          skip: { type: "integer", example: 0 },
          limit: { type: "integer", example: 30 },
        },
      },
      ProductsResponse: {
        type: "object",
        properties: {
          success: { type: "boolean", example: true },
          data: {
            type: "array",
            items: { $ref: "#/components/schemas/Product" },
          },
          meta: { $ref: "#/components/schemas/Meta" },
        },
      },
      SingleProductResponse: {
        type: "object",
        properties: {
          success: { type: "boolean", example: true },
          data: { $ref: "#/components/schemas/Product" },
        },
      },
      CategoriesResponse: {
        type: "object",
        properties: {
          success: { type: "boolean", example: true },
          data: {
            type: "array",
            items: { $ref: "#/components/schemas/Category" },
          },
        },
      },
      ErrorResponse: {
        type: "object",
        properties: {
          success: { type: "boolean", example: false },
          error: { type: "string", example: "Error message" },
        },
      },
    },
  },
}
