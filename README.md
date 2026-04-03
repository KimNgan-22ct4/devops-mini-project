# DEVOPS MINI PROJECT

## Thong tin sinh vien

- Ho ten: Truong Thi Kim Ngan
- Ma so sinh vien: 2251220164
- Lop: 22CT4

## Gioi thieu ung dung

Ung dung quan ly user don gian gom frontend, backend va database PostgreSQL. Nguoi dung co the xem danh sach user da luu trong database va them user moi thong qua form tren giao dien.

## Tinh nang

- Hien thi danh sach user tu PostgreSQL
- Them user moi bang form frontend
- API thong tin sinh vien tai `/about`
- API kiem tra he thong tai `/health`
- Cau hinh bang bien moi truong (`PORT`, `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASS`, `DB_NAME`, `APP_NAME`)
- Dong goi backend va frontend bang Docker
- Chay toan bo he thong bang Docker Compose

## Use Cases

1. Nguoi dung mo giao dien frontend de xem danh sach user hien co.
2. Nguoi dung nhap ten va email de tao user moi.
3. Frontend goi API backend de luu user vao PostgreSQL.
4. Backend tra ve user vua tao va frontend cap nhat danh sach ngay lap tuc.
5. Giang vien kiem tra endpoint `/about` va `/health`.

## Kien truc he thong

- Frontend: HTML/CSS/JavaScript, serve qua nginx container
- Backend: Node.js + Express
- Database: PostgreSQL 16

## API chinh

- `GET /about`: tra ve thong tin sinh vien
- `GET /health`: tra ve trang thai he thong
- `GET /users`: lay danh sach user
- `POST /users`: them user moi vao database

## Environment Variables

File: `backend/.env`

- `PORT=5050`
- `DB_HOST=localhost` khi chay local, Docker Compose se override thanh `db`
- `DB_PORT=5432`
- `DB_USER=postgres`
- `DB_PASS=211004`
- `DB_NAME=devopsdb`
- `APP_NAME=DEVOPS-MINI-PROJECT`

## Huong dan chay local

### Backend

```powershell
cd backend
npm install
node server.js
```

### Frontend

Mo file `frontend/index.html` bang trinh duyet, hoac chay frontend container theo Docker Compose.

## Huong dan chay bang Docker Compose

```powershell
docker compose up --build
```

Sau khi chay:

- Frontend: `http://localhost:3000`
- Backend: `http://localhost:5050`
- About: `http://localhost:5050/about`
- Health: `http://localhost:5050/health`

## Docker Hub

Can push 2 image:

- Backend image: `YOUR_DOCKERHUB_USERNAME/devops-mini-backend`
- Frontend image: `YOUR_DOCKERHUB_USERNAME/devops-mini-frontend`

Lenh mau:

```powershell
docker build -t YOUR_DOCKERHUB_USERNAME/devops-mini-backend:latest ./backend
docker build -t YOUR_DOCKERHUB_USERNAME/devops-mini-frontend:latest ./frontend
docker push YOUR_DOCKERHUB_USERNAME/devops-mini-backend:latest
docker push YOUR_DOCKERHUB_USERNAME/devops-mini-frontend:latest
```

## Minh chung can nop

- Link GitHub repository
- Link Docker Hub backend image
- Link Docker Hub frontend image
- Anh commit history trong VS Code
- Anh branch tren GitHub
- Anh Docker containers dang chay
- Anh endpoint `/about`
- Anh endpoint `/health`

## Danh gia checklist

- Co Backend + Frontend + Database: Co
- Co `/about`: Co
- Co `/health`: Co
- Co `.env`: Co
- Co Dockerfile: Co
- Co `docker-compose.yml`: Co
- Co Git branch va commit history: Co sau khi khoi tao local git
- Push Docker Hub: Ban can dang nhap va push bang tai khoan cua minh
