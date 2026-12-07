# Travlr Getaways — Full Stack Web Application (MEAN Stack)

**Author:** Sekou Kromah  
**Repository:** [herbie3514/cs465-fullstack](https://github.com)  

## Project Overview
Travlr Getaways is a full stack travel booking and administration platform built on the **MEAN stack (MongoDB, Express.js, Angular, and Node.js)**. The application provides two distinct user experiences backed by a shared RESTful API and NoSQL database: a fast, server-rendered customer-facing website for browsing travel packages and an authenticated Angular single-page application (SPA) for administrators to manage trip inventory in real time.

---

## Architecture

### Frontend Development Comparison: Express HTML/Templates vs. Angular SPA
Throughout this project, I implemented two complementary frontend architectures suited to different operational goals:
* **Customer-Facing Website (Express, HTML/CSS, and Handlebars):** Built inside `app_server` using a traditional server-side Model-View-Controller (MVC) pattern, this interface initially began as static HTML pages and evolved into dynamic Handlebars (`.hbs`) templates. When a customer navigates to a page like `/travel`, Express routes the request to a controller, retrieves trip records from the backend API, and compiles complete HTML on the server before sending it to the browser. This provides fast initial page loads and strong search engine indexing for public visitors.
* **Administrator Interface (Angular SPA & TypeScript):** Built inside `app_admin` using Angular, TypeScript, and Bootstrap CSS, the admin portal operates as a decoupled client-side single-page application. Rather than requesting new HTML pages from the server on every click, Angular loads a modular component bundle once and uses client-side routing (`app-routing.module.ts`) and `HttpClient` services to swap views and exchange lightweight JSON payloads asynchronously. While the SPA requires a slightly heavier initial download and careful client-side state management, it delivers an instantaneous, desktop-like workflow for creating, editing, and deleting travel packages without full-page reloads.

### Why a NoSQL MongoDB Database Was Used
MongoDB was selected for the data tier because its document-oriented model stores records as flexible BSON/JSON documents that align naturally with JavaScript objects across Node.js, Express, and Angular. Rather than forcing travel packages, itineraries, and user profiles into rigid relational tables and complex joins, MongoDB allows nested attributes—such as trip descriptions, resort metadata, pricing, and image references—to live together in cohesive documents. Pairing MongoDB with **Mongoose ODM** provided schema validation, structured data modeling, and clean asynchronous queries while preserving the speed and scalability of a NoSQL document store.

---

## Functionality

### How JSON Differs from JavaScript and Connects the Stack
While **JavaScript** is a full programming language capable of executing logic, functions, control flow, and DOM manipulation, **JSON (JavaScript Object Notation)** is a lightweight, language-independent text format strictly used for storing and transporting structured key-value data. In Travlr Getaways, JSON acts as the universal contract tying every layer of the stack together: MongoDB stores records in binary JSON (BSON), Mongoose serializes query results into JSON objects, the Express REST API transmits JSON payloads over HTTP (`res.json()`), and both the Handlebars views and Angular TypeScript models parse that exact same JSON structure to render trip cards and forms in the browser.

### Code Refactoring and Reusable UI Components
Several refactoring milestones improved the maintainability, modularity, and efficiency of the application:
* **Decoupling Data Access from Presentation:** Early static HTML pages were refactored into dynamic Handlebars templates driven by a centralized REST API (`app_api`), eliminating hardcoded trip listings and preventing duplicate database queries between the public site and admin portal.
* **Reusable Angular Components & Services:** In the Angular SPA, monolithic listing logic was refactored into modular, reusable components—specifically extracting `TripCardComponent` out of `TripListingComponent`, alongside dedicated `AddTripComponent`, `EditTripComponent`, `NavbarComponent`, and `LoginComponent` modules. Centralizing HTTP requests inside `TripDataService` and `AuthenticationService` eliminated repetitive API calls and made UI updates consistent across the entire admin interface.

---

## Testing

### Understanding HTTP Methods, Endpoints, and Security
Building and testing a full stack REST API requires verifying that each HTTP method maps cleanly to a specific CRUD operation on well-structured endpoints:
* **Public Read Endpoints:** `GET /api/trips` and `GET /api/trips/:tripCode` retrieve all travel packages or a single trip by code, returning `200 OK` with JSON data (or `404 Not Found` if a code does not exist).
* **Authentication Endpoints:** `POST /api/register` and `POST /api/login` validate user credentials against salted PBKDF2 password hashes in MongoDB via Passport.js and issue signed **JSON Web Tokens (JWT)**.
* **Protected Write Endpoints:** `POST /api/trips`, `PUT /api/trips/:tripCode`, and `DELETE /api/trips/:tripCode` modify database records and are guarded by custom `authenticateJWT` middleware.

Testing across these layers—using **Postman**, `curl`, and **Chrome DevTools**—required verifying both unauthenticated and authenticated flows. Without a valid `Authorization: Bearer <token>` header, protected endpoints must reject requests with `401 Unauthorized`, and the Angular UI hides administrative controls (`Add Trip`, `Edit Trip`, `Delete`). Once logged in, testing confirmed that Angular attaches the stored JWT to outgoing requests, receives `200 OK` or `201 Created` responses, and persists updates immediately across both the admin SPA and the public Express website.

---

## Reflection

### Career Growth and Marketable Skills
Completing the Travlr Getaways full stack application has directly strengthened my technical foundation as I transition deeper into **industrial automation and software engineering**. Designing a decoupled architecture—where a backend service layer exposes standardized endpoints to multiple client interfaces—mirrors modern industrial control and telemetry systems, where Programmable Logic Controllers (PLCs), local gateways, and supervisory dashboards exchange structured data in real time.

Through this course, I developed practical, marketable skills across the entire software lifecycle:
* **Full Stack & API Engineering:** Designing RESTful APIs with Node.js and Express, modeling NoSQL schemas in MongoDB/Mongoose, and building modular TypeScript frontends with Angular and Bootstrap.
* **Application Security & Authentication:** Implementing password hashing, Passport strategies, and stateless JWT authentication to protect sensitive write operations.
* **Debugging, Testing & Version Control:** Using Postman, browser network inspection, and Git branch workflows (`module3` through `module7`) to isolate CORS issues, validate payloads, and document system architecture clearly for technical and non-technical stakeholders.
