# Buy01 - Web Frontend

The **Buy01 Web Frontend** is a single-page application (SPA) built with Angular that interfaces with the **Buy01** microservices ecosystem (User Service, Media Service, Product Service). It provides users with intuitive browsing, secure authentication, user profile management, and image upload capabilities.

---

## Technical Stack

* **Framework:** Angular 17+ (TypeScript)
* **Styling:** CSS
* **State & Reactive Data:** RxJS, Signals
* **HTTP Client:** Angular HttpClient with Interceptors
* **Routing:** Angular Router with Guard-based Route Protection
* **Build Tool:** Angular CLI / Vite

---

## Features

* **JWT Authentication:** Stateful user authentication with automatic token storage (LocalStorage) and request interceptors.
* **Media Integration:** Seamless media uploads directly targeting the Cloudinary-backed Media Service.
* **Reactive Forms:** Strictly-typed Angular forms with custom client-side validation logic.
* **Route Guards:** Auth Guard protection for private user dashboards and administrative routes.
* **Responsive Layout:** Mobile-first user experience designed across screen resolutions.

---

## Getting Started

### Prerequisites

* **Node.js:** `v18.x` or `v20.x`
* **npm:** `v9.x` or later
* **Angular CLI:** Installed globally (`npm install -g @angular/cli`)

---

## Installation & Setup

1. **Clone the repository and navigate into the directory:**
   ```bash
   cd buy01-frontend
   ```
2. **Install project dependencies:**
   ```bash
   npm install
   ```
3. **Configure Environment Variables:**
    Update or create environment files inside src/environments/:
    src/environments/environment.ts (Development):

    ```bash
   export const environment = {
        production: false,
        apiUrls: {
            media: 'http://localhost:8082/api/v1/media',
            user: 'http://localhost:8081/api/v1/users',
            gateway: 'http://localhost:8080/api/v1'
        }
    };
   ```

## Development Server
* Run the local development server:
    ```bash
    ng serve
    ```
    Navigate to http://localhost:4200/. The application will automatically reload if you change any of the source files.
## Project Structure
```bash 
src/app/
├── core/
│   ├── guards/
│   │   ├── auth.guard.ts
│   │   └── role.guard.ts
│   ├── interceptors/
│   │   └── jwt.interceptor.ts
│   ├── models/
│   │   ├── user.model.ts
│   │   ├── product.model.ts
│   │   └── media.model.ts
│   └── services/
│       ├── auth.service.ts
│       ├── product.service.ts
│       └── media.service.ts
├── features/
│   ├── auth/
│   │   ├── login/login.component.ts
│   │   └── register/register.component.ts
│   ├── products/
│   │   └── product-list/product-list.component.ts
│   └── seller/
│       ├── dashboard/seller-dashboard.component.ts
│       └── media-manager/media-manager.component.ts
├── shared/
│   └── navbar/navbar.component.ts
├── app.config.ts
├── app.routes.ts
└── app.component.ts
```

## API Interceptor & Headers

All outgoing HTTP requests automatically append authentication headers via JwtInterceptor:

```bash
    // Sends JWT bearer token and X-User-Id header automatically
    req = req.clone({
        setHeaders: {
            Authorization: `Bearer ${token}`,
            'X-User-Id': currentUserId
        }
    });
```

