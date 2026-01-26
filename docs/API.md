# Products API Documentation

REST API for the e-commerce demo application. All endpoints return JSON responses.

## Interactive Documentation

Try the API directly in your browser:

- **Production**: https://ecomm-dummy.vercel.zone/api/docs
- **Local**: http://localhost:3000/api/docs

## Base URL

```
/api
```

## Response Format

All responses follow this structure:

```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "total": 100,
    "skip": 0,
    "limit": 30
  }
}
```

Error responses:

```json
{
  "success": false,
  "error": "Error message"
}
```

## Endpoints

### Products

#### List Products

```
GET /api/products
```

**Query Parameters:**

| Parameter | Type   | Default | Description                                  |
| --------- | ------ | ------- | -------------------------------------------- |
| limit     | number | 30      | Number of products (1-100)                   |
| skip      | number | 0       | Offset for pagination                        |
| sortBy    | string | -       | Sort field: `price`, `rating`, `title`, `id` |
| order     | string | asc     | Sort order: `asc`, `desc`                    |

**Example:**

```bash
curl "https://ecomm-dummy.vercel.zone//api/products?limit=10&sortBy=price&order=desc"
```

#### Get Single Product

```
GET /api/products/:id
```

**Example:**

```bash
curl "https://ecomm-dummy.vercel.zone//api/products/1"
```

#### Search Products

```
GET /api/products/search
```

**Query Parameters:**

| Parameter | Type   | Required | Description       |
| --------- | ------ | -------- | ----------------- |
| q         | string | Yes      | Search query      |
| limit     | number | No       | Number of results |
| skip      | number | No       | Offset            |

**Example:**

```bash
curl "https://ecomm-dummy.vercel.zone//api/products/search?q=phone"
```

### Categories

#### List Categories

```
GET /api/categories
```

Returns all available product categories with slug and display name.

**Example:**

```bash
curl "https://ecomm-dummy.vercel.zone//api/categories"
```

**Response:**

```json
{
  "success": true,
  "data": [
    { "slug": "smartphones", "name": "Smartphones" },
    { "slug": "laptops", "name": "Laptops" }
  ]
}
```

#### Get Products by Category

```
GET /api/categories/:slug/products
```

**Query Parameters:**

| Parameter | Type   | Default | Description        |
| --------- | ------ | ------- | ------------------ |
| limit     | number | 30      | Number of products |
| skip      | number | 0       | Offset             |

**Example:**

```bash
curl "https://ecomm-dummy.vercel.zone//api/categories/smartphones/products"
```

## HTTP Status Codes

| Code | Description                  |
| ---- | ---------------------------- |
| 200  | Success                      |
| 400  | Bad Request (invalid params) |
| 404  | Resource not found           |
| 500  | Server error                 |

## Data Source

This API proxies [DummyJSON](https://dummyjson.com/docs/products) for demo purposes.
