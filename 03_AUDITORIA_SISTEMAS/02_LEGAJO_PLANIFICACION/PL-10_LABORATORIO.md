# Configuración y recepción de laboratorios

| Componente | Chiqui Market | VíaPass |
|---|---|---|
| Aplicación | Laravel 13.x y PHP 8.4.x | Next.js 16.x y React 19.x |
| Entorno Node | 24.x LTS para recursos | 24.x LTS para aplicación |
| Datos | PostgreSQL 17.x | PostgreSQL provisto por Supabase |
| Servicios | Nginx 1.30.x y PHP-FPM | Vercel y Supabase Auth |
| Dependencias | Composer 2.x y npm compatible | npm y cliente Supabase compatibles |

Las líneas corresponden al diseño. Cada entrega identifica las versiones instaladas, dependencias, commit, configuración y despliegue examinados.

## Requisitos de recepción

1. Código y dependencias reproducibles, con origen y licencias identificados.
2. Migraciones y datos sintéticos restablecibles.
3. Cuentas de distintos titulares y roles para comprobar accesos.
4. Recorrido de compra o cargo completo y trazable.
5. Configuración y registros disponibles para los procedimientos.
6. Método de copia y restauración en un entorno de prueba.

La versión inicial y la corregida conservan identificadores distintos. La demostración pública utiliza la versión revisada; los escenarios deliberadamente vulnerables se ejecutan en laboratorio aislado.
