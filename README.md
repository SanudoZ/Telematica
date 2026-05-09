<<<<<<< HEAD
# Tricky

Proyecto final que despliega una página web en la que se puede jugar tricky

##Instruccion de uso:

Despues de que el docker corra, simplemente copiar y pegar la "http://3.212.21.119/" en el navegador

##Requisitos

Se debe tener instalado:
- Docker 
- Docker Compose
- Git

## Estructura del proyecto

plaintext
tricky/
│
├── Dockerfile
├── docker-compose.yml
├── README.md
├── index.html
├── style.css
└── script.js

## Tecnologías usadas

- Docker
- Nginx
- HTML5
- CSS3
- JavaScript
- AWS EC2
- GitHub

# Instrucciones de uso

## 1. Clonar el repositorio

git clone https://github.com/SanudoZ/Telematica.git
---

## 2. Entrar al proyecto

cd tricky

---

## 3. Construir y desplegar el contenedor


sudo docker compose up -d

---

## 4. Verificar que el contenedor esté activo


sudo docker ps


---

## 5. Acceder a la aplicación

Abrir en navegador:


http://3.212.21.119/ (Tal vez cambie porque es la ip publica elástica de AWS)

---

## Construcción

docker build -t tricky .
=======
# Telematica
# Telematica
>>>>>>> 81ba2a814ac708512c325b7ecde0f1a0da24446e
