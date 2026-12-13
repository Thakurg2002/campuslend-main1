# \# CampusLend – Student Equipment \& Book Lending Hub

# 

# A lightweight peer-to-peer web application built for \*\*CMP-N204-0 Software Engineering (Alternative Assessment)\*\* at the University of Roehampton. CampusLend enables university students to list textbooks, calculators, chargers, lab kits, and other study equipment for borrowing, manage loan requests, and track item availability.

# 

# \- \*\*Student Name:\*\* Girendra kumar Thakur

# \- \*\*Student ID:\*\* A00025476

# \- \*\*Module:\*\* CMP-N204-0 Software Engineering

# 

# \---

# 

# \## Features

# 

# \- \*\*User Authentication:\*\* Secure student registration and login using `express-session` and `bcryptjs` password hashing.

# \- \*\*Browse \& Search:\*\* Filter available study items by keyword or category (`Textbook`, `Calculator`, `Charger`, `Lab Kit`, `Other`).

# \- \*\*Full CRUD \& Loan Workflow:\*\*

# &#x20; - \*\*Create:\*\* List new study equipment or submit borrow requests with pickup notes.

# &#x20; - \*\*Read:\*\* View recently listed items, item details, incoming requests, and outgoing borrow requests.

# &#x20; - \*\*Update:\*\* Owners can approve, decline, or mark loans as returned; borrowers can also return approved items, automatically toggling item status between `available` and `borrowed`.

# &#x20; - \*\*Delete:\*\* Owners can remove their own listings.

# \- \*\*Database Management:\*\* Pre-configured \*\*phpMyAdmin\*\* container for visual database inspection.

# \- \*\*Continuous Integration:\*\* GitHub Actions workflow (`.github/workflows/main.yml`) that installs dependencies and runs Node.js syntax checks on every push and pull request to `main`.

# 

# \---

# 

# \## Tech Stack

# 

# | Layer | Technology |

# | :--- | :--- |

# | \*\*Backend\*\* | Node.js 20, Express.js |

# | \*\*Templating\*\* | Pug |

# | \*\*Database\*\* | MySQL 8.0 (`mysql2`), phpMyAdmin |

# | \*\*Authentication\*\* | `express-session`, `bcryptjs` |

# | \*\*Containerisation\*\* | Docker \& Docker Compose |

# | \*\*CI/CD\*\* | GitHub Actions |

# 

# \---

# 

# \## Project Structure

# 

# ```text

# CampusLend-main/

# ├── .github/

# │   └── workflows/

# │       └── main.yml                 # GitHub Actions CI pipeline

# ├── README.md

# └── CampusLend – Student Equipment \& Book Lending Hub/

# &#x20;   ├── Dockerfile

# &#x20;   ├── docker-compose.yml           # Orchestrates web, db, and phpmyadmin

# &#x20;   ├── .env / env-sample            # Environment variables

# &#x20;   ├── index.js                     # Server entry point

# &#x20;   ├── package.json

# &#x20;   ├── sd2-db.sql                   # Database schema \& demo seed data

# &#x20;   ├── app/

# &#x20;   │   ├── app.js                   # Express app configuration

# &#x20;   │   ├── middleware/

# &#x20;   │   │   ├── auth.js              # Route protection middleware

# &#x20;   │   │   └── session.js           # Session \& flash message middleware

# &#x20;   │   ├── routes/

# &#x20;   │   │   ├── home.js              # Homepage route

# &#x20;   │   │   ├── auth.js              # Register, login, logout routes

# &#x20;   │   │   ├── resources.js         # Browse, search, create, delete items

# &#x20;   │   │   └── loans.js             # Borrow requests \& status updates

# &#x20;   │   └── services/

# &#x20;   │       └── db.js                # MySQL connection pool

# &#x20;   ├── static/

# &#x20;   │   ├── css/main.css

# &#x20;   │   └── js/main.js

# &#x20;   └── views/

# &#x20;       ├── layouts/base.pug

# &#x20;       ├── partials/                # nav.pug, flash.pug, footer.pug

# &#x20;       └── pages/                   # home, login, register, resources, my-loans, etc.

