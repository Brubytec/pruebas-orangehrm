# Pruebas de Software — OrangeHRM
**Examen de Suficiencia · Electiva VI — Pruebas y Automatización de Software**
Corporación Universitaria Autónoma del Cauca · 2026

---

## Aplicación bajo prueba

**OrangeHRM** es un sistema de gestión de recursos humanos (HRMS) de código abierto ampliamente usado en entornos empresariales reales. Permite gestionar empleados, permisos, nómina y reportes organizacionales.

| | |
|---|---|
| **Web (demo pública)** | https://opensource-demo.orangehrmlive.com |
| **Credenciales** | Usuario: `Admin` / Contraseña: `admin123` |
| **Android** | App oficial OrangeHRM instalada en emulador Android Studio |
| **API REST** | `https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/` |

> **¿Por qué OrangeHRM?** Es un sistema empresarial real con módulos de autenticación, gestión de empleados y permisos — exactamente el tipo de aplicación que se prueba en proyectos de software reales.

---

## Estructura del repositorio

```
pruebas-orangehrm/
├── unit-tests/           → Pruebas unitarias con Jest (JavaScript)
│   ├── src/              → Módulos de lógica de negocio
│   └── tests/            → Archivos .test.js
├── web-tests/            → Pruebas E2E web con Playwright
│   └── tests/            → Archivos .spec.js
├── api-tests/            → Colección Postman + scripts Newman
├── mobile-tests/         → Pruebas Android con Appium + WebdriverIO
│   └── tests/
├── docs/
│   └── reportes/         → Capturas de pantalla y reportes generados
└── README.md
```

---

## Requisitos del ambiente

### Software requerido

| Herramienta | Versión | Descarga |
|---|---|---|
| Node.js | 20 LTS | https://nodejs.org |
| Java JDK | 17 | https://adoptium.net |
| Android Studio | 2024.1+ | https://developer.android.com/studio |
| Postman | Desktop | https://postman.com/downloads |

### Verificar instalaciones
```bash
node --version      # debe mostrar v20.x.x
npm --version       # debe mostrar 10.x.x
java --version      # debe mostrar 17.x.x
appium --version    # debe mostrar 2.x.x
newman --version    # debe mostrar 6.x.x
```

---

## Instalación paso a paso

### 1. Clonar el repositorio
```bash
git clone https://github.com/TU_USUARIO/pruebas-orangehrm.git
cd pruebas-orangehrm
```

### 2. Instalar Appium y Newman globalmente
```bash
npm install -g appium
npm install -g newman newman-reporter-htmlextra
appium driver install uiautomator2
```

### 3. Configurar emulador Android
1. Abrir Android Studio → Virtual Device Manager
2. Crear dispositivo: **Pixel 6** con **Android 13 (API 33)**
3. Iniciar el emulador antes de correr las pruebas móviles
4. Instalar la APK de OrangeHRM en el emulador

---

## Ejecución de pruebas

### Pruebas unitarias (Jest)
```bash
cd unit-tests
npm install
npx jest --coverage
# Reporte generado en: coverage/lcov-report/index.html
```

### Pruebas E2E web (Playwright)
```bash
cd web-tests
npm install
npx playwright install chromium
npx playwright test --headed
# Reporte HTML generado en: playwright-report/index.html
```

### Pruebas de API (Newman)
```bash
cd api-tests
newman run orangehrm-api.postman_collection.json \
  -r htmlextra \
  --reporter-htmlextra-export ../docs/reportes/api-report.html
```

### Pruebas móviles Android (Appium)
```bash
# Paso 1: Iniciar el servidor Appium (en una terminal aparte)
appium

# Paso 2: Verificar que el emulador esté corriendo
adb devices

# Paso 3: Ejecutar las pruebas
cd mobile-tests
npm install
npx wdio run wdio.conf.js
```

---

## Videos tutoriales

| # | Contenido | Duración | Enlace |
|---|---|---|---|
| Video 1 | Ambiente configurado y aplicación en funcionamiento | 5–8 min | (pendiente) |
| Video 2 | Casos de prueba manuales — técnicas aplicadas | 5–8 min | (pendiente) |
| Video 3 | Pruebas unitarias con Jest | 5–8 min | (pendiente) |
| Video 4 | Pruebas E2E web (Playwright) + API (Postman/Newman) | 8–10 min | (pendiente) |
| Video 5 | Pruebas Android (Appium) + Reportes y conclusiones | 8–10 min | (pendiente) |

---

## Documento técnico

El documento técnico completo se encuentra en:
`docs/Casos_Prueba_Manuales_OrangeHRM.docx`

---

*Bryan Gaviria · Ingeniería de Software y Computación · 2026*
