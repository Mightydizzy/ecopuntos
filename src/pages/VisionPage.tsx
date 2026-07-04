import { Globe, Leaf, Smartphone, Target, Users } from 'lucide-react'
import { APP_NAME, APP_VERSION } from '../constants/appVersion'

export function VisionPage() {
  return (
    <div className="space-y-6 pb-4">
      <header>
        <h1 className="text-xl font-bold text-stone-800">Visión del proyecto</h1>
        <p className="text-sm text-stone-500">Contexto y propósito de {APP_NAME}</p>
      </header>

      <section className="rounded-2xl border border-oasis-100 bg-oasis-50 p-4">
        <div className="mb-2 flex items-center gap-2 text-oasis-700">
          <Leaf className="h-5 w-5" />
          <h2 className="font-semibold">¿Qué es EcoPuntos?</h2>
        </div>
        <p className="text-sm leading-relaxed text-stone-600">
          EcoPuntos es una app de acompañamiento para huéspedes que eligen participar
          voluntariamente en el ahorro de recursos durante su estadía en un complejo turístico
          aislado de la Región de Atacama. El cupo diario de puntos representa un consumo
          promedio normal — no un límite castigador — e incentiva a usar menos para acumular
          beneficios.
        </p>
      </section>

      <section className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm">
        <div className="mb-2 flex items-center gap-2 text-stone-700">
          <Users className="h-5 w-5" />
          <h2 className="font-semibold">¿Quién la usa?</h2>
        </div>
        <p className="text-sm leading-relaxed text-stone-600">
          Visitantes de camping, cabañas y casas que quieren colaborar con el cuidado del
          entorno sin perder comodidad. Familias y grupos — como la usuaria demo en cabaña
          familiar — suelen consumir más agua y energía, pero están dispuestos a ahorrar si
          reciben información clara, alertas útiles y recompensas concretas.
        </p>
      </section>

      <section className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm">
        <div className="mb-2 flex items-center gap-2 text-stone-700">
          <Target className="h-5 w-5" />
          <h2 className="font-semibold">Contexto de ahorro</h2>
        </div>
        <div className="space-y-3 text-sm leading-relaxed text-stone-600">
          <p>
            El complejo busca reducir el consumo promedio por estadía en un 25% en un año, en
            un entorno desértico-costero con escasez hídrica y energía solar. Las duchas
            (especialmente post-playa) y la iluminación nocturna son los puntos críticos.
          </p>
          <p>
            EcoPuntos combina medición simple, consejos del asistente virtual y un sistema de
            puntos positivo: sin multas, sin cortes de servicio y sin cobros extra. El ahorro
            se vive como una acción voluntaria y beneficiosa.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm">
        <div className="mb-2 flex items-center gap-2 text-stone-700">
          <Smartphone className="h-5 w-5" />
          <h2 className="font-semibold">Navegador restringido</h2>
        </div>
        <p className="text-sm leading-relaxed text-stone-600">
          En producción, la app correría en un dispositivo entregado en recepción — navegador
          kiosk o WebView Android — limitado al dominio del complejo. Así el huésped accede
          solo a EcoPuntos durante su estadía, sin distracciones. La app nativa Android no
          forma parte de este prototipo.
        </p>
      </section>

      <section className="rounded-2xl border border-sand-200 bg-white p-4 shadow-sm">
        <div className="mb-2 flex items-center gap-2 text-stone-700">
          <Globe className="h-5 w-5" />
          <h2 className="font-semibold">Próximos pasos</h2>
        </div>
        <ul className="list-inside list-disc space-y-1 text-sm text-stone-600">
          <li>Medición real por tipo de alojamiento</li>
          <li>Alertas automáticas según metas de ahorro</li>
          <li>Canje integrado con la tienda del complejo</li>
          <li>Encuesta de satisfacción al check-out</li>
        </ul>
      </section>

      <footer className="border-t border-sand-200 pt-4 text-center">
        <p className="text-xs font-medium text-stone-500">{APP_VERSION}</p>
        <p className="mt-1 text-xs text-stone-400">
          Matías Riquelme · Valeria Maggini — INACAP Copiapó
        </p>
        <p className="mt-1 text-xs text-stone-400">Innovación y Emprendimiento II</p>
      </footer>
    </div>
  )
}
