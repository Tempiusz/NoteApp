# Note App – aplikacja do zarządzania notatkami

## Opis projektu

Note App to prosta aplikacja webowa umożliwiająca tworzenie, edytowanie i usuwanie notatek.
Projekt został wykonany w JavaScript z wykorzystaniem nowoczesnych frameworków oraz uruchamiany jest w środowisku kontenerowym Docker.

Aplikacja składa się z:

* **frontendu** (React + Vite)
* **backendu** (Node.js)
* komunikacji poprzez REST API
* architektury kontenerowej (Docker + Docker Compose)

Projekt spełnia wymagania:

* aplikacja w JS
* wykorzystanie frameworków JS
* uruchamianie w kontenerach Docker

---

## Funkcjonalności

* dodawanie notatek (tytuł + treść)
* wyświetlanie listy notatek
* edytowanie istniejących notatek
* usuwanie notatek
* data utworzenia notatki
* nowoczesny, czytelny interfejs użytkownika
* logika aplikacji oparta na programowaniu funkcyjnym (reducers, pure functions)

---

## Stack technologiczny

### Frontend

* React
* Vite
* JavaScript (ES6+)
* CSS (bez frameworków UI)

### Backend

* Node.js
* Express
* REST API

### Inne

* Docker
* Docker Compose

---

## Struktura projektu

```
note-app/
├── docker-compose.yml
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       ├── app.js
│       └── notes/
│           ├── domain.js
│           └── handlers.js
└── frontend/
    ├── Dockerfile
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── App.css
        ├── main.jsx
        ├── reducers/
        │   └── notesReducer.js
        └── services/
            └── api.js
```

---

## Wymagania

* Docker
* Docker Compose

Nie jest wymagane lokalne instalowanie Node.js ani npm.

---

## Instrukcja uruchomienia

### 1. Sklonuj repozytorium / pobierz projekt

```bash
git clone <adres_repozytorium>
cd note-app
```

lub rozpakuj archiwum z projektem.

---

### 2. Uruchom aplikację w Dockerze

W katalogu głównym projektu:

```bash
docker compose up --build
```

Docker:

* zbuduje obrazy frontend i backend
* uruchomi oba kontenery
* zestawi komunikację między nimi

---

### 3. Otwórz aplikację w przeglądarce

Frontend:

```
http://localhost:5173
```

---

## Uwagi techniczne

* Dane notatek są przechowywane w pamięci aplikacji (bez bazy danych)
* Po restarcie kontenerów dane nie są zachowywane
* Projekt został celowo uproszczony, aby ułatwić uruchomienie na dowolnym systemie
