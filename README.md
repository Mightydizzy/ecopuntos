# EcoPuntos — Prototipo React

Prototipo navegable del sistema de puntos sostenibles para un complejo turístico en Atacama. Mobile-first, datos mock realistas, asistente virtual y alertas de consumo.

## Requisitos

- Node.js 18+
- npm

## Instalación y ejecución local

```bash
npm install
npm run dev
```

Abre `http://localhost:5173` en el navegador.

### Demo en el teléfono (sin hosting de pago)

1. Conecta PC y teléfono a la **misma red WiFi**.
2. Ejecuta `npm run dev` (Vite ya está configurado con `host: true`).
3. En la terminal verás una URL de red local, por ejemplo: `http://192.168.1.x:5173`.
4. Abre esa URL en el navegador del teléfono.

En Windows, si no aparece la IP, ejecuta `ipconfig` y busca la dirección IPv4 de tu adaptador WiFi.

## Uso del prototipo

1. En login, pulsa **Entrar como demo (María López)** o usa cualquier correo/código.
2. **Inicio:** consumo de agua y energía vs promedio del alojamiento; banco de puntos canjeables.
3. **Stats:** gráficos de consumo y ahorro diario.
4. **Canjear:** catálogo de premios con puntos acumulados.
5. **Visión:** contexto del proyecto, usuarios objetivo y versión de la app.
6. **Perfil:** alertas de consumo (meta por día o por estadía) y explicación del sistema.
7. Toca el **asistente** (ratoncito) en la esquina inferior para consejos de ahorro.

### Modelo de puntos

- El cupo diario (ej. 300 pts en cabaña familiar) = consumo **promedio esperado**, no un límite castigador.
- Si consumes menos, el sobrante se acumula al cerrar el día y puedes canjearlo.
- Consumir en el promedio no penaliza; solo no genera puntos extra.

## Justificación: navegador restringido

En producción, EcoPuntos correría en un dispositivo entregado en recepción (navegador kiosk o WebView Android) **restringido al dominio del complejo**. Así el huésped accede solo a la app durante la estadía, sin distracciones. La app nativa Android no forma parte de este prototipo.

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run preview` | Previsualizar build |

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS 4
- React Router
- Recharts
- Lucide React

## Versión

`v0.1.0-prototipo`

## Equipo

Matías Riquelme · Valeria Maggini — INACAP Copiapó · Innovación y Emprendimiento II
