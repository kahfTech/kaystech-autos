# Kaystech Autos website

A car dealer website for Kaystech Autos, Alagbado, Lagos. Built by KahfTech.

- `frontend/` is the website (React). It works on its own with the built-in sample cars.
- `backend/` is the Django backend. It stores cars, inspection bookings and enquiries, and gives the team an admin page.

## What works in this version

- Home page: hero with search, featured cars, new arrivals, why choose us, all cars with filters, inspection booking, sell/trade-in form, FAQ, contact and footer.
- Every car has a details page (opens over the page, has its own share link) with three ways to move forward: buy on WhatsApp, book an inspection, or pay online (switched off until Paystack is added).
- Saved cars (the heart) are kept on the visitor's phone.
- Forms open WhatsApp with the message already written. They can also send by email.
- With the backend connected, bookings and enquiries are also saved for the team and emailed to them, and the cars come from the admin page.
- "Designed and built by KahfTech" in the footer opens WhatsApp to 0706 839 5592.

## Not built yet (later phases)

Paystack payments, seller accounts with 8-photo upload and a status dashboard, Cloudinary, promo pages, admin roles and audit logs. The code is laid out so they can be added without redesigning the site.

## Before it goes live

1. The 8 cars are **samples**. The prices, mileage and descriptions are invented. Replace them with real cars, then remove the "Sample" tag by unticking "Is sample" in the admin (or `"sample": false` in `frontend/src/data/cars.json`).
2. The Mercedes and Corolla photos are not the client's own cars. Replace them with photos of cars on the lot.
3. Read the FAQ answers and the "Why choose us" text with the client and change anything that is not how they work.
4. No social media links are on the site yet because none were given. Add them in `frontend/src/components/Footer.jsx`.

## Run the website on your computer

You need Node.js 20 or newer.

```
cd frontend
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

## Run the backend on your computer

You need Python 3.11 or newer.

```
cd backend
python -m venv .venv
source .venv/bin/activate          # on Windows: .venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env               # on Windows: copy .env.example .env
python manage.py makemigrations cars
python manage.py migrate
python manage.py seed_cars
python manage.py createsuperuser
python manage.py runserver
```

- `makemigrations` creates the database setup files in `backend/cars/migrations`. Commit them to GitHub.
- `seed_cars` loads the sample cars and the FAQ. Run it once.
- Admin page: http://127.0.0.1:8000/admin/
- Check the API: http://127.0.0.1:8000/api/cars/
- Run the backend tests with `python manage.py test`.

To make the website use the backend, create `frontend/.env` with this line (copy `frontend/.env.example`) and restart `npm run dev`:

```
VITE_API_URL=http://127.0.0.1:8000
```

With that line set, the website shows only what the backend sends. If the backend is down, visitors see a message with a WhatsApp button instead of cars.

## Add or change cars

- **With the backend:** open the admin page, then Cars. You can change prices and tick Featured, New or Sold right in the list. Photos can be uploaded or pasted as web addresses.
- **Without the backend:** edit `frontend/src/data/cars.json` and put photos in `frontend/public/cars`.

## Change phone numbers, WhatsApp or email

Edit `frontend/src/config.js`. The WhatsApp number there is written with the country code and no zero: `2349055837928`. The team email for notifications is `TEAM_EMAIL` in `backend/.env`.

## Zoho

The forms use the site's own form until you paste a Zoho form link into `zoho.inspectionFormUrl` and `zoho.enquiryFormUrl` in `frontend/src/config.js`. For email from the backend, fill in the Zoho Mail lines in `backend/.env`.

## Put it online

**Website.** Push the project to GitHub. The file `.github/workflows/deploy.yml` publishes the `frontend` folder to GitHub Pages: in the repository, go to Settings, Pages, and set the source to GitHub Actions. Vercel and Netlify also work: set the root folder to `frontend`, the build command to `npm run build` and the output folder to `dist`.

**Backend.** Use any host that runs Django (Render, Railway and similar). Set the start command to `gunicorn config.wsgi`, and set these settings on the host:

| Setting | Value |
| --- | --- |
| `DEBUG` | `0` |
| `SECRET_KEY` | a long random string |
| `ALLOWED_HOSTS` | the backend's address, without `https://` |
| `CORS_ALLOWED_ORIGINS` | the website's address, with `https://` |
| `CSRF_TRUSTED_ORIGINS` | the backend's address, with `https://` |
| `DATABASE_URL` | the PostgreSQL address from the host |

After the first deploy, run `python manage.py migrate`, `python manage.py seed_cars` (or add real cars), `python manage.py collectstatic --noinput` and `python manage.py createsuperuser`.

Then set `VITE_API_URL` to the backend's address. On GitHub Pages, add it in the repository under Settings, Secrets and variables, Actions, Variables.

**Photos on the live server.** Many hosts delete uploaded files when they restart. Until Cloudinary is added, paste photo web addresses into the "image url" box instead of uploading files.

## Logo and credits

The Kaystech Autos logo in the header and footer was redrawn as a sharp vector from the client's flyer, in white for the dark background. Fonts (Montserrat and DM Sans) are free under the SIL Open Font License; the licence files are in `frontend/src/assets/fonts`.
