# Architecture — Phase 1

```text
Browser (React/Vite :5173)
        |
        | HTTP / JSON (Axios)
        v
FastAPI (:8000)
        |
        | SQLAlchemy + PyMySQL
        v
MySQL (:3306)
```

Planned areas:
- Customer: home, catalogue, product detail, cart, checkout, account, orders
- Admin/staff: dashboard, products, variants, inventory, orders, customers,
  coupons, returns, reports and role-based access
- Integrations: Razorpay, Shiprocket and Cloudinary

Phase 1 establishes local development and health checks. Later phases add
database models/migrations, authentication/authorization, catalogue and
inventory APIs, customer flows, admin workflows, payments, shipping, tests
and deployment.
