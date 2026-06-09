from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Zepto Clone API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

PRODUCTS = [
    {
        "id": 1,
        "name": "Fresh Bananas",
        "category": "Fruits & Veggies",
        "image": "https://placehold.co/240x180/fff3c4/222?text=Bananas",
        "weight": "6 pcs",
        "price": 48,
        "originalPrice": 60,
        "discount": 20,
        "brand": "Farm Fresh",
        "inStock": True,
    },
    {
        "id": 2,
        "name": "Red Apples",
        "category": "Fruits & Veggies",
        "image": "https://placehold.co/240x180/ffe1e7/222?text=Apples",
        "weight": "4 pcs",
        "price": 129,
        "originalPrice": 159,
        "discount": 19,
        "brand": "Himalaya Farms",
        "inStock": True,
    },
    {
        "id": 3,
        "name": "Tomatoes",
        "category": "Fruits & Veggies",
        "image": "https://placehold.co/240x180/ffe3dc/222?text=Tomatoes",
        "weight": "500 g",
        "price": 32,
        "originalPrice": 42,
        "discount": 24,
        "brand": "Daily Veg",
        "inStock": True,
    },
    {
        "id": 4,
        "name": "Amul Milk",
        "category": "Dairy",
        "image": "https://placehold.co/240x180/e6f7ff/222?text=Milk",
        "weight": "1 L",
        "price": 68,
        "originalPrice": 72,
        "discount": 6,
        "brand": "Amul",
        "inStock": True,
    },
    {
        "id": 5,
        "name": "Greek Yogurt",
        "category": "Dairy",
        "image": "https://placehold.co/240x180/f5eeff/222?text=Yogurt",
        "weight": "400 g",
        "price": 145,
        "originalPrice": 180,
        "discount": 19,
        "brand": "Epigamia",
        "inStock": True,
    },
    {
        "id": 6,
        "name": "Paneer Block",
        "category": "Dairy",
        "image": "https://placehold.co/240x180/fff8df/222?text=Paneer",
        "weight": "200 g",
        "price": 92,
        "originalPrice": 110,
        "discount": 16,
        "brand": "Milky Mist",
        "inStock": True,
    },
    {
        "id": 7,
        "name": "Potato Chips",
        "category": "Snacks",
        "image": "https://placehold.co/240x180/fff0dc/222?text=Chips",
        "weight": "82 g",
        "price": 35,
        "originalPrice": 50,
        "discount": 30,
        "brand": "Lay's",
        "inStock": True,
    },
    {
        "id": 8,
        "name": "Choco Cookies",
        "category": "Snacks",
        "image": "https://placehold.co/240x180/f7e4d4/222?text=Cookies",
        "weight": "120 g",
        "price": 69,
        "originalPrice": 90,
        "discount": 23,
        "brand": "Unibic",
        "inStock": True,
    },
    {
        "id": 9,
        "name": "Masala Nachos",
        "category": "Snacks",
        "image": "https://placehold.co/240x180/ffe8b5/222?text=Nachos",
        "weight": "150 g",
        "price": 85,
        "originalPrice": 100,
        "discount": 15,
        "brand": "Cornitos",
        "inStock": True,
    },
    {
        "id": 10,
        "name": "Cold Coffee",
        "category": "Beverages",
        "image": "https://placehold.co/240x180/eed9c4/222?text=Coffee",
        "weight": "240 ml",
        "price": 79,
        "originalPrice": 99,
        "discount": 20,
        "brand": "Sleepy Owl",
        "inStock": True,
    },
    {
        "id": 11,
        "name": "Orange Juice",
        "category": "Beverages",
        "image": "https://placehold.co/240x180/ffe4b2/222?text=Juice",
        "weight": "1 L",
        "price": 119,
        "originalPrice": 145,
        "discount": 18,
        "brand": "Real",
        "inStock": True,
    },
    {
        "id": 12,
        "name": "Sourdough Bread",
        "category": "Bakery",
        "image": "https://placehold.co/240x180/f6dfc7/222?text=Bread",
        "weight": "400 g",
        "price": 99,
        "originalPrice": 125,
        "discount": 21,
        "brand": "The Baker's Dozen",
        "inStock": True,
    },
    {
        "id": 13,
        "name": "Frozen Momos",
        "category": "Frozen",
        "image": "https://placehold.co/240x180/e5f2ff/222?text=Momos",
        "weight": "300 g",
        "price": 149,
        "originalPrice": 199,
        "discount": 25,
        "brand": "Prasuma",
        "inStock": True,
    },
    {
        "id": 14,
        "name": "Floor Cleaner",
        "category": "Cleaning",
        "image": "https://placehold.co/240x180/e8fff1/222?text=Cleaner",
        "weight": "1 L",
        "price": 165,
        "originalPrice": 210,
        "discount": 21,
        "brand": "Lizol",
        "inStock": True,
    },
    {
        "id": 15,
        "name": "Herbal Shampoo",
        "category": "Personal Care",
        "image": "https://placehold.co/240x180/e9f1ff/222?text=Shampoo",
        "weight": "340 ml",
        "price": 179,
        "originalPrice": 230,
        "discount": 22,
        "brand": "Dove",
        "inStock": True,
    },
]


@app.get("/health")
def health_check():
    return {"status": "ok"}


@app.get("/api/categories")
def list_categories():
    return sorted({product["category"] for product in PRODUCTS})


@app.get("/api/products")
def list_products(
    category: str | None = Query(default=None),
    search: str | None = Query(default=None),
):
    items = PRODUCTS
    if category:
        items = [item for item in items if item["category"].lower() == category.lower()]
    if search:
        needle = search.lower()
        items = [
            item
            for item in items
            if needle in item["name"].lower()
            or needle in item["category"].lower()
            or needle in item["brand"].lower()
        ]
    return {"products": items}
