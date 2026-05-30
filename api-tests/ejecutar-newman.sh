#!/bin/bash
# ejecutar-newman.sh
# Ejecuta la colección Postman con Newman y genera reporte HTML

echo "================================================"
echo "  Pruebas de API - OrangeHRM"
echo "================================================"

newman run orangehrm-api.postman_collection.json \
  --reporters cli,htmlextra \
  --reporter-htmlextra-export ../docs/reportes/api-report.html \
  --reporter-htmlextra-title "Reporte API OrangeHRM" \
  --timeout-request 10000

echo ""
echo "Reporte generado en: docs/reportes/api-report.html"
