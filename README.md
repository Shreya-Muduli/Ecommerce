# 🛒 E-Commerce Website

A full-stack E-Commerce web application developed as part of the **Happieloop Full Stack Web Development Internship**.

The project allows users to register, log in, browse products, manage their shopping cart, maintain a wishlist, and place orders through a responsive web interface powered by a FastAPI backend and PostgreSQL database.

---

## 🚀 Live Demo

**Frontend:**  
https://spiffy-maamoul-aec355.netlify.app/

**Backend API:**  
https://ecommerce-womk.onrender.com/

**API Documentation (Swagger):**  
https://ecommerce-womk.onrender.com/docs

---

## 📌 Features

### User Authentication
- User Registration
- User Login
- JWT Authentication
- Secure Password Hashing

### Products
- View all products
- Product details
- Category support
- Product images

### Shopping Cart
- Add products to cart
- Update quantity
- Remove items
- View cart

### Wishlist
- Add products to wishlist
- Remove products
- View wishlist

### Orders
- Place orders
- Order history
- Order confirmation

### Backend
- RESTful API using FastAPI
- PostgreSQL database
- SQLAlchemy ORM
- Pydantic validation
- CORS support

---

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- FastAPI
- Python
- SQLAlchemy
- Pydantic
- Uvicorn
- JWT Authentication

### Database
- PostgreSQL (Neon)

### Deployment
- Render (Backend)
- Netlify (Frontend)

### Version Control
- Git
- GitHub

---

## 📂 Project Structure

```
Ecommerce/
│
├── fastapi_app/
│   ├── app/
│   ├── uploads/
│   ├── requirements.txt
│   └── ...
│
├── frontend/
│   ├── css/
│   ├── js/
│   ├── images/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── cart.html
│   ├── checkout.html
│   └── ...
│
├── django_app/
│
├── README.md
└── .gitignore
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/Shreya-Muduli/Ecommerce.git
```

### 2. Navigate to the Project

```bash
cd Ecommerce
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate the Virtual Environment

**Windows**

```bash
venv\Scripts\activate
```

### 5. Install Dependencies

```bash
pip install -r fastapi_app/requirements.txt
```

### 6. Configure Environment Variables

Create a `.env` file inside `fastapi_app`:

```env
DATABASE_URL=your_database_url
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

### 7. Run the Backend

```bash
cd fastapi_app

uvicorn app.main:app --reload
```

Open:

```
http://127.0.0.1:8000/docs
```

### 8. Run the Frontend

Open:

```
frontend/index.html
```

in your web browser.

---

## 📸 Screenshots

You can include screenshots such as:

- Home Page
- Login Page
- Registration Page
- Product Listing
- Shopping Cart
- Wishlist
- Checkout
- Swagger API Documentation

---

## 📖 Learning Outcomes

Through this project, I gained hands-on experience with:

- Building REST APIs using FastAPI
- JWT-based authentication
- PostgreSQL database integration
- SQLAlchemy ORM
- Frontend and backend integration
- CRUD operations
- Cloud deployment using Render and Netlify
- Git and GitHub workflow

---

## 👩‍💻 Author

**Shreya Muduli**

GitHub:
https://github.com/Shreya-Muduli

LinkedIn:
https://www.linkedin.com/in/shreya-muduli-48711b394

---

## 📄 License

This project was developed for educational purposes as part of the **Happieloop Full Stack Web Development Internship**.
