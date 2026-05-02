<template>
  <div class="page-shell">
    <header class="site-header">
      <a class="brand" href="#top" :aria-label="copy.brand">
        <img src="/branding/nexora-icon.png" alt="" />
        <span>{{ copy.brand }}</span>
      </a>

      <nav class="nav-links" :aria-label="copy.navLabel">
        <a href="#platform">{{ copy.nav.platform }}</a>
        <a href="#nexora">{{ copy.nav.ai }}</a>
        <a href="#pricing">{{ copy.nav.pricing }}</a>
        <a href="#install">{{ copy.nav.install }}</a>
      </nav>

      <div class="header-actions">
        <div class="locale-switch" :aria-label="copy.language">
          <button
            v-for="option in locales"
            :key="option.code"
            type="button"
            :class="{ active: locale === option.code }"
            @click="locale = option.code"
          >
            {{ option.label }}
          </button>
        </div>
        <a class="header-cta" href="#install">
          <CalendarCheck :size="18" />
          <span>{{ copy.demo }}</span>
        </a>
      </div>
    </header>

    <main id="top">
      <section class="hero-section">
        <div class="hero-media" aria-hidden="true">
          <div class="hero-orb">
            <img src="/branding/nexora-cloud-logo.png" alt="" class="hero-logo-cloud" />
          </div>
          <div class="live-board">
            <div class="board-top">
              <span>{{ copy.hero.boardEyebrow }}</span>
              <strong>{{ copy.hero.boardStatus }}</strong>
            </div>
            <div class="board-metrics">
              <div v-for="item in copy.hero.tiles" :key="item.label">
                <span>{{ item.label }}</span>
                <strong>{{ item.value }}</strong>
                <small>{{ item.meta }}</small>
              </div>
            </div>
            <div class="board-command">
              <Sparkles :size="17" />
              <span>{{ copy.hero.command }}</span>
            </div>
          </div>
        </div>

        <div class="hero-content">
          <p class="eyebrow">{{ copy.hero.eyebrow }}</p>
          <h1>{{ copy.hero.title }}</h1>
          <p class="hero-copy">{{ copy.hero.subtitle }}</p>
          <div class="hero-actions">
            <a class="primary-action" href="#install">
              <Send :size="18" />
              <span>{{ copy.hero.primary }}</span>
            </a>
            <a class="secondary-action" href="#pricing">
              <BadgeDollarSign :size="18" />
              <span>{{ copy.hero.secondary }}</span>
            </a>
          </div>
        </div>
      </section>

      <section class="signal-strip" :aria-label="copy.signalsLabel">
        <div
          v-for="(signal, index) in copy.signals"
          :key="signal.label"
          class="signal-item"
          :class="`tone-${signal.tone}`"
        >
          <div class="signal-node">
            <span>{{ String(index + 1).padStart(2, '0') }}</span>
          </div>
          <span class="signal-label">{{ signal.label }}</span>
          <strong>{{ signal.value }}</strong>
          <p>{{ signal.note }}</p>
        </div>
      </section>

      <section id="platform" class="section-block">
        <div class="section-head">
          <p class="eyebrow">{{ copy.platform.eyebrow }}</p>
          <h2>{{ copy.platform.title }}</h2>
          <p>{{ copy.platform.text }}</p>
        </div>

        <div class="platform-wow">
          <div class="platform-ring" aria-hidden="true"></div>
          <div class="platform-line line-operator" aria-hidden="true"></div>
          <div class="platform-line line-owner" aria-hidden="true"></div>
          <div class="platform-line line-shell" aria-hidden="true"></div>

          <div class="platform-core">
            <img src="/branding/nexora-icon.png" alt="" />
            <span>{{ copy.platform.visual.core }}</span>
          </div>

          <div class="platform-node node-operator">
            <span>01</span>
            <strong>{{ copy.platform.visual.operator }}</strong>
            <small>{{ copy.platform.visual.operatorText }}</small>
          </div>

          <div class="platform-node node-owner">
            <span>02</span>
            <strong>{{ copy.platform.visual.owner }}</strong>
            <small>{{ copy.platform.visual.ownerText }}</small>
          </div>

          <div class="platform-node node-shell">
            <span>03</span>
            <strong>{{ copy.platform.visual.shell }}</strong>
            <small>{{ copy.platform.visual.shellText }}</small>
          </div>

          <div class="platform-signal signal-ai">
            <Sparkles :size="15" />
            <span>{{ copy.platform.visual.aiSignal }}</span>
          </div>
          <div class="platform-signal signal-billing">
            <WalletCards :size="15" />
            <span>{{ copy.platform.visual.billingSignal }}</span>
          </div>
        </div>

        <div class="module-grid">
          <article v-for="module in localizedModules" :key="module.title" class="module-card">
            <component :is="module.icon" :size="24" />
            <h3>{{ module.title }}</h3>
            <p>{{ module.text }}</p>
          </article>
        </div>
      </section>

      <section class="section-block feature-flow-section">
        <div class="section-head">
          <p class="eyebrow">{{ copy.featureFlow.eyebrow }}</p>
          <h2>{{ copy.featureFlow.title }}</h2>
          <p>{{ copy.featureFlow.text }}</p>
        </div>

        <div class="feature-flow-map">
          <span class="flow-orbit orbit-one" aria-hidden="true"></span>
          <span class="flow-orbit orbit-two" aria-hidden="true"></span>
          <span class="flow-orbit orbit-three" aria-hidden="true"></span>
          <svg class="flow-sequence-lines" viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true">
            <path
              class="flow-path-base"
              pathLength="8"
              d="M 180 128 L 500 80 L 820 128 L 855 320 L 770 515 L 500 560 L 230 515 L 145 320 L 180 128"
            />
            <path
              class="flow-path-active"
              pathLength="8"
              d="M 180 128 L 500 80 L 820 128 L 855 320 L 770 515 L 500 560 L 230 515 L 145 320 L 180 128"
            />
          </svg>

          <div class="flow-core">
            <img src="/branding/nexora-icon.png" alt="" />
            <span>{{ copy.featureFlow.core }}</span>
            <strong>{{ copy.featureFlow.coreText }}</strong>
          </div>

          <article
            v-for="(node, index) in localizedFeatureNodes"
            :key="node.title"
            class="flow-node"
            :class="`flow-node-${index + 1}`"
            :style="{
              '--delay': `${index * -0.42}s`,
              '--sequence-delay': `${index * 1.2 + 0.18}s`,
            }"
          >
            <component :is="node.icon" :size="18" />
            <span>{{ node.label }}</span>
            <strong>{{ node.title }}</strong>
            <p>{{ node.text }}</p>
          </article>
        </div>
      </section>

      <section id="nexora" class="ai-section">
        <div class="ai-copy">
          <p class="eyebrow">{{ copy.ai.eyebrow }}</p>
          <h2>{{ copy.ai.title }}</h2>
          <p>{{ copy.ai.text }}</p>
        </div>

        <div class="assistant-showcase">
          <div class="assistant-wave wave-one" aria-hidden="true"></div>
          <div class="assistant-wave wave-two" aria-hidden="true"></div>
          <div class="assistant-logo">
            <img src="/branding/nexora-icon.png" alt="" />
          </div>
          <div class="assistant-dialog">
            <p class="dialog-user">{{ copy.ai.ownerLine }}</p>
            <p class="dialog-ai">{{ copy.ai.nexoraLine }}</p>
            <button type="button">
              <ShieldCheck :size="17" />
              <span>{{ copy.ai.button }}</span>
            </button>
          </div>
        </div>
      </section>

      <section class="experience-section">
        <article v-for="item in localizedExperiences" :key="item.title" class="experience-card">
          <component :is="item.icon" :size="26" />
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </section>

      <section id="pricing" class="section-block pricing-section">
        <div class="pricing-intro">
          <div class="section-head compact pricing-heading">
            <p class="eyebrow">{{ copy.pricing.eyebrow }}</p>
            <h2>{{ copy.pricing.title }}</h2>
          </div>

          <div class="pricing-visual" aria-hidden="true">
            <div class="pricing-orbit">
              <span class="pricing-ring outer"></span>
              <span class="pricing-ring inner"></span>
              <span class="pricing-dot dot-one"></span>
              <span class="pricing-dot dot-two"></span>
              <img src="/branding/nexora-icon.png" alt="" />
            </div>

            <div class="pricing-floating-card pricing-basic">
              <span>{{ copy.plans[0].name }}</span>
              <strong>{{ copy.plans[0].price }}</strong>
              <small>{{ copy.plans[0].unit }}</small>
            </div>

            <div class="pricing-floating-card pricing-pro">
              <span>{{ copy.plans[1].name }}</span>
              <strong>{{ copy.plans[1].price }}</strong>
              <small>{{ copy.plans[1].unit }}</small>
            </div>
          </div>
        </div>

        <div class="pricing-grid">
          <article
            v-for="plan in copy.plans"
            :key="plan.code"
            class="pricing-card"
            :class="{ featured: plan.code === 'pro', 'coming-soon': plan.comingSoon }"
          >
            <div class="plan-glow" aria-hidden="true"></div>
            <div class="plan-head">
              <span class="plan-badge">{{ plan.badge }}</span>
              <h3>{{ plan.name }}</h3>
              <p>{{ plan.description }}</p>
            </div>

            <div class="plan-price">
              <strong>{{ plan.price }}</strong>
              <span>{{ plan.unit }}</span>
            </div>

            <a v-if="!plan.comingSoon" class="plan-action" href="#install">{{ copy.pricing.cta }}</a>
            <button v-else class="plan-action plan-action--soon" type="button" disabled>
              {{ copy.pricing.soonCta }}
            </button>

            <div class="feature-group">
              <h4>{{ copy.pricing.included }}</h4>
              <ul>
                <li v-for="feature in plan.included" :key="feature" class="included">
                  <Check :size="16" />
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </div>

            <div v-if="plan.comingSoon" class="feature-group soon-note">
              <h4>{{ copy.pricing.soonLabel }}</h4>
              <ul>
                <li class="included">
                  <Sparkles :size="16" />
                  <span>{{ copy.pricing.soonText }}</span>
                </li>
              </ul>
            </div>

            <div v-else-if="plan.excluded?.length" class="feature-group muted">
              <h4>{{ copy.pricing.notIncluded }}</h4>
              <ul>
                <li v-for="feature in plan.excluded" :key="feature" class="excluded">
                  <span class="minus-mark">−</span>
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </div>

            <div v-else class="feature-group pro-note">
              <h4>{{ copy.pricing.proIncludes }}</h4>
              <ul>
                <li class="included">
                <Check :size="16" />
                  <span>{{ copy.pricing.everythingIncluded }}</span>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section id="install" class="install-section">
        <div class="install-copy">
          <p class="eyebrow">{{ copy.install.eyebrow }}</p>
          <h2>{{ copy.install.title }}</h2>
          <p>{{ copy.install.text }}</p>

          <div class="install-console">
            <div class="install-core" aria-hidden="true">
              <span class="install-ring ring-one"></span>
              <span class="install-ring ring-two"></span>
              <span class="install-pulse pulse-one"></span>
              <span class="install-pulse pulse-two"></span>
              <img src="/branding/nexora-icon.png" alt="" />
            </div>

            <div class="install-steps">
              <span v-for="(step, index) in copy.install.steps" :key="step">
                <small>{{ String(index + 1).padStart(2, '0') }}</small>
                {{ step }}
              </span>
            </div>
          </div>
        </div>

        <form
          class="lead-form"
          :class="{ 'lead-form--submitting': submitting, 'lead-form--success': submitState === 'success' }"
          @submit.prevent="submitLead"
        >
          <div class="form-glow" aria-hidden="true"></div>
          <Transition name="lead-loading">
            <div v-if="submitting" class="lead-loading" role="status" aria-live="polite">
              <span class="lead-loading-orbit">
                <LoaderCircle :size="26" />
              </span>
              <strong>{{ copy.form.loadingTitle }}</strong>
              <p>{{ copy.form.loadingText }}</p>
            </div>
          </Transition>
          <label>
            <span>{{ copy.form.club }}</span>
            <input v-model.trim="lead.club" required :placeholder="copy.form.clubPlaceholder" />
          </label>
          <div class="form-row">
            <label>
              <span>{{ copy.form.city }}</span>
              <input v-model.trim="lead.city" required :placeholder="copy.form.cityPlaceholder" />
            </label>
            <label>
              <span>{{ copy.form.pcs }}</span>
              <input v-model.number="lead.pcs" required type="number" min="1" placeholder="32" />
            </label>
          </div>
          <div class="form-row">
            <label>
              <span>{{ copy.form.plan }}</span>
              <select v-model="lead.plan">
                <option value="basic">Basic</option>
                <option value="pro">Pro</option>
              </select>
            </label>
            <label>
              <span>{{ copy.form.contact }}</span>
              <input v-model.trim="lead.contact" required :placeholder="copy.form.contactPlaceholder" />
            </label>
          </div>
          <label>
            <span>{{ copy.form.message }}</span>
            <textarea v-model.trim="lead.message" rows="4" :placeholder="copy.form.messagePlaceholder"></textarea>
          </label>
          <button class="form-submit" type="submit" :disabled="submitting">
            <LoaderCircle v-if="submitting" :size="18" class="spin" />
            <Send v-else :size="18" />
            <span>{{ submitting ? copy.form.sending : copy.form.submit }}</span>
          </button>
          <Transition name="lead-alert">
            <div
              v-if="submitState"
              class="lead-alert"
              :class="`lead-alert--${submitState}`"
              role="status"
              aria-live="polite"
            >
              <span class="lead-alert-icon">
                <Check v-if="submitState === 'success'" :size="22" />
                <ShieldCheck v-else :size="22" />
              </span>
              <span>
                <strong>{{ submitState === 'success' ? copy.form.successTitle : copy.form.errorTitle }}</strong>
                <p>{{ submitMessage }}</p>
              </span>
            </div>
          </Transition>
        </form>

        <div class="direct-contact" :aria-label="copy.contacts.label">
          <div class="direct-contact-copy">
            <p class="eyebrow">{{ copy.contacts.eyebrow }}</p>
            <h3>{{ copy.contacts.title }}</h3>
            <p>{{ copy.contacts.text }}</p>
          </div>

          <div class="contact-link-grid">
            <a
              v-for="person in contactPeople"
              :key="person.phoneHref"
              class="contact-link-card"
              :href="person.phoneHref"
            >
              <span class="contact-link-icon">
                <PhoneCall :size="19" />
              </span>
              <span class="contact-link-body">
                <strong>{{ person.name }}</strong>
                <small>{{ person.phone }}</small>
              </span>
              <span class="contact-link-cta">{{ copy.contacts.action }}</span>
            </a>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <span>{{ copy.brand }}</span>
      <p>{{ copy.footer }}</p>
    </footer>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from 'vue'
import {
  BadgeDollarSign,
  CalendarCheck,
  Check,
  Gauge,
  ImagePlus,
  LayoutDashboard,
  LoaderCircle,
  MonitorSmartphone,
  PhoneCall,
  Send,
  ShieldCheck,
  Sparkles,
  TimerReset,
  WalletCards,
} from 'lucide-vue-next'

const defaultLeadEndpoint = typeof window !== 'undefined'
  && ['localhost', '127.0.0.1'].includes(window.location.hostname)
  ? 'http://localhost:8080/api/landing/leads'
  : '/api/landing/leads'

const leadEndpoint = import.meta.env.VITE_LEAD_ENDPOINT || defaultLeadEndpoint
const locales = [
  { code: 'uz', label: 'UZ' },
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
]

const locale = ref('uz')

const contactPeople = [
  { name: 'Abdulloh', phone: '+998 93 594 51 62', phoneHref: 'tel:+998935945162' },
  { name: 'Humoyun', phone: '+998 94 357 77 57', phoneHref: 'tel:+998943577757' },
]

const iconMap = {
  dashboard: LayoutDashboard,
  billing: WalletCards,
  ai: Sparkles,
  mobile: MonitorSmartphone,
  content: ImagePlus,
  pricing: Gauge,
  banner: ImagePlus,
  timer: TimerReset,
  money: BadgeDollarSign,
  security: ShieldCheck,
}

const translations = {
  uz: {
    brand: 'Nexora Cloud',
    navLabel: 'Landing navigatsiyasi',
    language: 'Til',
    nav: { platform: 'Platforma', ai: 'Nexora AI', pricing: 'Tariflar', install: "O'rnatish" },
    demo: "Demo so'rash",
    hero: {
      eyebrow: 'Kompyuter klub operatsion tizimi',
      title: 'Kompyuter klubingizni AI bilan boshqariladigan platformaga aylantiring.',
      subtitle:
        "Nexora Cloud hisob-kitob, shell, operator paneli, ega mobil ilovasi va Nexora AI yordamchisini bitta zamonaviy boshqaruv markaziga jamlaydi.",
      primary: "O'rnatish so'rovi qoldirish",
      secondary: "Tariflarni ko'rish",
      boardEyebrow: 'NEXORA JONLI BOSHQARUV',
      boardStatus: '24 ta kompyuter onlayn',
      command: "Bo'sh onlayn kompyuterlarni blokla va egaga signal yubor.",
      tiles: [
        { label: 'Bugungi tushum', value: '18.4M UZS', meta: '+12% kechaga nisbatan' },
        { label: 'Smena', value: 'Ochiq', meta: 'Operator: Aziz' },
        { label: 'Bandlik', value: '68%', meta: 'VIP zonada talab yuqori' },
      ],
    },
    signalsLabel: "Nexora Cloud asosiy ko'rsatkichlari",
    signals: [
      { label: 'Jonli boshqaruv', badge: 'Panel', value: '24 kompyuter signali', note: 'Operator ekrani, kompyuter holati va buyruqlar bitta joyda.', tone: 'cyan' },
      { label: 'Ega nazorati', badge: 'Mobil', value: 'KPI telefonda', note: 'Tushum, smena va ogohlantirishlar egaga darhol ko‘rinadi.', tone: 'green' },
      { label: 'Nexora AI', badge: 'Pro', value: 'Ovozli yordam', note: 'Savol bering, tizim holatni tushuntirib tavsiya beradi.', tone: 'blue' },
      { label: 'Billing tizimi', badge: 'Hisob', value: 'Aniq hisob', note: 'Har bir sessiya va tarif oynasi izohli saqlanadi.', tone: 'amber' },
    ],
    platform: {
      eyebrow: 'Platforma',
      title: 'Operator, ega va shell bitta tizimda ishlaydi.',
      text:
        "Har bir modul klub ichidagi real ish jarayoniga bog'langan: sessiyani boshlash/to‘xtatish, smena, to‘lov, banner, ega nazorati va AI tavsiyalar bir-biridan ajralib ketmaydi.",
      visual: {
        core: 'Nexora Core',
        operator: 'Operator',
        operatorText: 'Sessiya, to‘lov va kompyuter nazorati',
        owner: 'Ega',
        ownerText: 'KPI, smena va tezkor qarorlar',
        shell: 'Shell',
        shellText: 'Bloklangan ekran, banner va buyruqlar',
        aiSignal: 'AI tavsiya tayyor',
        billingSignal: 'Hisob-kitob real vaqtda',
      },
    },
    modules: [
      { icon: 'dashboard', title: 'CP boshqaruv paneli', text: 'Kompyuterlar, mijozlar, smena, bron, hisobot va sozlamalar operator ishiga mos tartibda.' },
      { icon: 'billing', title: 'Sessiya va hisob-kitob', text: 'Tarif oynalari, pauza/davom ettirish, yakuniy hisob va to‘lov hodisalari izohli saqlanadi.' },
      { icon: 'ai', title: 'Nexora AI', text: 'Ovozli buyruq, proaktiv signal, yordam rejasi va tasdiqli boshqaruv.' },
      { icon: 'mobile', title: 'Ega mobil ilovasi', text: 'Ega uchun KPI, smena, trend va Nexora yordamchisi telefonda.' },
      { icon: 'content', title: 'Shell kontent', text: 'Banner, klub vizuali va shell ekranlari uchun brend materiallarni boshqarish.' },
      { icon: 'pricing', title: 'Dinamik tarif', text: "Zona narxlarini vaqt va kunlar bo'yicha boshqarish uchun tarif tizimi tayyor." },
    ],
    featureFlow: {
      eyebrow: 'Nexora ekotizimi',
      title: 'Barcha funksiyalar bitta jonli boshqaruv xaritasida ishlaydi.',
      text:
        'Operator buyruq beradi, shell bajaradi, billing aniq hisoblaydi, ega telefondan kuzatadi va Nexora AI kerakli tavsiyani chiqaradi.',
      core: 'Nexora Core',
      coreText: 'Real vaqt oqimi',
      command: 'Bitta signal butun klub bo‘ylab xavfsiz va izohli tarqaladi.',
      nodes: [
        { icon: 'dashboard', label: '01 / CP', title: 'Operator panel', text: 'Kompyuter holati, mijoz, bron va buyruqlar.' },
        { icon: 'billing', label: '02 / Hisob', title: 'Sessiya hisob-kitobi', text: 'Boshlash/to‘xtatish, yakuniy hisob va to‘lov jurnali.' },
        { icon: 'pricing', label: '03 / Tarif', title: 'Dinamik narx', text: 'Zona, vaqt oynasi va kunlar bo‘yicha tarif.' },
        { icon: 'banner', label: '04 / Shell', title: 'Banner studiya', text: 'Logo bilan bloklangan ekran bannerlarini tarqatish.' },
        { icon: 'mobile', label: '05 / Ega', title: 'Mobil nazorat', text: 'KPI, smena, trend va muhim ogohlantirishlar.' },
        { icon: 'ai', label: '06 / AI', title: 'Nexora yordamchi', text: 'Ovozli savol, tavsiya va tasdiqli bajarish.' },
        { icon: 'timer', label: '07 / Vaqt', title: 'Sessiya tizimi', text: 'Pauza, davom ettirish va aniq vaqt sanog‘i.' },
        { icon: 'money', label: '08 / Pul', title: 'Hisobot va to‘lov', text: 'Tushum, balans, smena va hisobotlar bir joyda.' },
      ],
    },
    ai: {
      eyebrow: 'Nexora AI',
      title: 'Faqat suhbat emas. Klubni kuzatadigan va kerakli yordamni taklif qiladigan yordamchi.',
      text:
        'Nexora ega va operatorga muhim signal beradi, xavfsiz tavsiyalarni tayyorlaydi va riskli buyruqlarni tasdiq bilan bajaradi.',
      ownerLine: 'Ega: Bugungi holat qanday?',
      nexoraLine:
        'Nexora: 4 ta kompyuter bo‘sh. Tushum kechagidan 12% yuqori. VIP zona uchun kechki tarif oynasini tavsiya qilaman.',
      button: "Yordam rejasini ko'rish",
    },
    experiences: [
      { icon: 'mobile', title: 'Ega mobil ilovasi', text: "KPI, smena holati, qisqa trend va Nexora ovozli boshqaruvi egaga telefonidan ko'rinadi." },
      { icon: 'banner', title: 'Shell banner studiyasi', text: 'Klub logosi bilan bloklangan ekran bannerlarini zona yoki barcha kompyuterlar uchun tayyorlab tarqatasiz.' },
      { icon: 'timer', title: 'Hisob-kitob tizimi', text: 'Tarif oynalari, pauza/davom ettirish, to‘lov jurnali va aniq vaqt sanog‘i bitta tizim orqali yuradi.' },
    ],
    pricing: {
      eyebrow: 'Tariflar',
      title: 'Klubingizga mos tarifni tanlang.',
      cta: 'Shu tarifni tanlash',
      included: 'Nimalar bor',
      notIncluded: 'Basic tarifda yo‘q',
      proIncludes: 'Pro farqi',
      everythingIncluded: 'Basicdagi barcha imkoniyatlar Pro ichida ham bor.',
      soonCta: 'Yaqinda',
      soonLabel: 'Yaqinda ochiladi',
      soonText: 'Bu tarif hozir tayyorlanmoqda va birinchi klublar bilan pilot tarzda sinovdan o‘tadi.',
    },
    plans: [
      {
        code: 'basic',
        badge: 'Asosiy boshqaruv',
        name: 'Basic',
        description: 'Operator, hisob-kitob va ega nazorati uchun kerakli asosiy funksiyalar.',
        price: '20 000 UZS',
        unit: '1 ta kompyuter / oy',
        included: [
          'Operator paneli va kompyuter nazorati',
          'Sessiya hisob-kitobi, smena va hisobotlar',
          'Mijoz bazasi, balans va to‘lovlar',
          'Ega uchun mobil KPI paneli',
          'Qo‘lda shell banner yuklash',
        ],
        excluded: [
          'Nexora AI ovozli yordamchi',
          'AI banner va klub vizual generatsiyasi',
          'Oldindan ogohlantirish va xavfsiz avtopilot',
          'AI tahlil va foyda tavsiyalari',
        ],
      },
      {
        code: 'pro',
        badge: 'AI bilan',
        name: 'Pro',
        description: 'AI, avtomatlashtirish va premium shell brending kerak bo‘lgan klublar uchun.',
        price: '35 000 UZS',
        unit: '1 ta kompyuter / oy',
        included: [
          'Basicdagi barcha imkoniyatlar',
          'Nexora AI ovozli yordamchi',
          'Oldindan ogohlantirish va xavfsiz avtopilot',
          'AI banner va klub vizual eskizi',
          'AI tahlil va foyda tavsiyalari',
        ],
        excluded: [],
      },
      {
        code: 'growth',
        badge: 'Yaqinda',
        name: 'Growth',
        description: 'Monetizatsiya, mijozlar oqimi va klub ehtiyojiga moslashadigan premium tizim.',
        price: '40 000 UZS',
        unit: '1 ta kompyuter / oy',
        comingSoon: true,
        included: [
          'Monetizatsiya imkoniyatlari',
          'Mijozlar oqimini tahlil qilish',
          'Sizning ehtiyojlaringizdan kelib chiqib moslashadigan tizim',
          'Klub o‘sishi uchun tavsiya va ssenariylar',
        ],
        excluded: [],
      },
    ],
    install: {
      eyebrow: "O'rnatish so'rovi",
      title: 'Klubingizga Nexora Cloud ulashni boshlaymiz.',
      text: "Klub nomi, shahar, kompyuter soni va aloqa ma'lumotini qoldiring. Jamoa siz bilan bog'lanib, tarif va o'rnatish jarayonini kelishadi.",
      steps: ["1. Klub ma'lumoti", '2. Tarif tanlash', "3. Demo va o'rnatish"],
    },
    form: {
      club: 'Klub nomi',
      clubPlaceholder: 'Masalan: A-ZONE Arena',
      city: 'Shahar',
      cityPlaceholder: 'Toshkent',
      pcs: 'Kompyuter soni',
      plan: 'Tarif',
      contact: 'Aloqa',
      contactPlaceholder: '+998 yoki Telegram username',
      message: 'Qisqa izoh',
      messagePlaceholder: 'Qachon demo qilish qulay? Shell hozir qaysi tizimda?',
      submit: "So'rov yuborish",
      sending: 'Yuborilmoqda...',
      loadingTitle: "So'rovingiz yuborilmoqda",
      loadingText: 'Nexora Cloud jamoasiga maʼlumotlarni tayyorlab uzatyapmiz.',
      successTitle: 'Rahmat, so‘rovingiz qabul qilindi!',
      success: "Siz bilan tez orada Nexora Cloud jamoasi bog'lanadi.",
      errorTitle: "So'rov yuborilmadi",
      error: "So'rov yuborilmadi. Aloqa ma'lumotini tekshirib, qayta urinib ko'ring.",
    },
    contacts: {
      label: 'Nexora Cloud bevosita aloqa raqamlari',
      eyebrow: 'Bevosita aloqa',
      title: 'Jamoamiz bilan hoziroq bog‘laning.',
      text: 'Savolingiz bo‘lsa yoki demo vaqtini kelishmoqchi bo‘lsangiz, Abdulloh yoki Humoyunga qo‘ng‘iroq qiling.',
      action: 'Qo‘ng‘iroq qilish',
    },
    footer: 'Kompyuter klublari uchun AI, hisob-kitob va shell boshqaruv platformasi.',
  },
  ru: {
    brand: 'Nexora Cloud',
    navLabel: 'Навигация лендинга',
    language: 'Язык',
    nav: { platform: 'Платформа', ai: 'Nexora AI', pricing: 'Тарифы', install: 'Внедрение' },
    demo: 'Запросить демо',
    hero: {
      eyebrow: 'Операционная система компьютерного клуба',
      title: 'Превратите компьютерный клуб в платформу с ИИ-управлением.',
      subtitle:
        'Nexora Cloud объединяет биллинг, shell, панель оператора, мобильное приложение владельца и помощника Nexora AI в одном центре управления.',
      primary: 'Оставить заявку',
      secondary: 'Смотреть тарифы',
      boardEyebrow: 'NEXORA ЖИВОЕ УПРАВЛЕНИЕ',
      boardStatus: '24 ПК онлайн',
      command: 'Заблокировать свободные онлайн ПК и отправить сигнал владельцу.',
      tiles: [
        { label: 'Выручка сегодня', value: '18.4M UZS', meta: '+12% к вчера' },
        { label: 'Смена', value: 'Открыта', meta: 'Оператор: Aziz' },
        { label: 'Загрузка', value: '68%', meta: 'VIP зона выше нормы' },
      ],
    },
    signalsLabel: 'Ключевые показатели Nexora Cloud',
    signals: [
      { label: 'Живое управление', badge: 'Панель', value: '24 ПК на связи', note: 'Экран оператора, статус ПК и команды собраны в одном месте.', tone: 'cyan' },
      { label: 'Контроль владельца', badge: 'Телефон', value: 'KPI в телефоне', note: 'Выручка, смена и уведомления сразу видны владельцу.', tone: 'green' },
      { label: 'Nexora AI', badge: 'Pro', value: 'Голосовой помощник', note: 'Задайте вопрос, система объяснит ситуацию и предложит решение.', tone: 'blue' },
      { label: 'Биллинг-движок', badge: 'Журнал', value: 'Точный расчет', note: 'Каждая сессия и тарифное окно сохраняются прозрачно.', tone: 'amber' },
    ],
    platform: {
      eyebrow: 'Платформа',
      title: 'Оператор, владелец и shell работают в одной системе.',
      text:
        'Каждый модуль связан с реальными процессами клуба: старт и стоп сессии, смена, оплата, баннеры, контроль владельца и ИИ-рекомендации не живут отдельно.',
      visual: {
        core: 'Nexora Core',
        operator: 'Оператор',
        operatorText: 'Сессии, оплата и контроль ПК',
        owner: 'Владелец',
        ownerText: 'KPI, смена и быстрые решения',
        shell: 'Shell',
        shellText: 'Экран блокировки, баннеры и команды',
        aiSignal: 'ИИ-рекомендация готова',
        billingSignal: 'Биллинг в реальном времени',
      },
    },
    modules: [
      { icon: 'dashboard', title: 'CP панель', text: 'ПК, клиенты, смены, бронирования, отчеты и настройки собраны под работу оператора.' },
      { icon: 'billing', title: 'Сессии и биллинг', text: 'Тарифные окна, пауза/продолжение, финальный расчет и журнал списаний сохраняются прозрачно.' },
      { icon: 'ai', title: 'Nexora AI', text: 'Голосовые команды, проактивные сигналы, план помощи и выполнение через подтверждение.' },
      { icon: 'mobile', title: 'Мобильное приложение владельца', text: 'KPI, смена, короткий тренд и Nexora доступны владельцу с телефона.' },
      { icon: 'content', title: 'Shell-контент', text: 'Баннеры, визуалы клуба и бренд-материалы для shell-экранов.' },
      { icon: 'pricing', title: 'Динамические тарифы', text: 'Система готова управлять ценами зон по времени и дням недели.' },
    ],
    featureFlow: {
      eyebrow: 'Экосистема Nexora',
      title: 'Все функции работают на одной живой карте управления.',
      text:
        'Оператор отправляет команду, shell выполняет, биллинг считает точно, владелец видит все в телефоне, а Nexora AI дает нужную рекомендацию.',
      core: 'Nexora Core',
      coreText: 'Поток в реальном времени',
      command: 'Один сигнал безопасно и прозрачно проходит через весь клуб.',
      nodes: [
        { icon: 'dashboard', label: '01 / CP', title: 'Панель оператора', text: 'Статус ПК, клиенты, бронь и команды.' },
        { icon: 'billing', label: '02 / Счет', title: 'Биллинг сессий', text: 'Старт/стоп, финальный расчет и журнал оплат.' },
        { icon: 'pricing', label: '03 / Тариф', title: 'Динамическая цена', text: 'Зоны, временные окна и дни недели.' },
        { icon: 'banner', label: '04 / Shell', title: 'Студия баннеров', text: 'Баннеры экрана блокировки с логотипом клуба.' },
        { icon: 'mobile', label: '05 / Владелец', title: 'Мобильный контроль', text: 'KPI, смена, тренд и важные уведомления.' },
        { icon: 'ai', label: '06 / AI', title: 'Nexora помощник', text: 'Голосовой вопрос, рекомендация и подтверждение.' },
        { icon: 'timer', label: '07 / Время', title: 'Session engine', text: 'Пауза, продолжение и точный таймер.' },
        { icon: 'money', label: '08 / Деньги', title: 'Отчеты и оплаты', text: 'Выручка, баланс, смена и отчеты в одном месте.' },
      ],
    },
    ai: {
      eyebrow: 'Nexora AI',
      title: 'Это не просто чат. Это помощник, который следит за клубом и предлагает действия.',
      text:
        'Nexora показывает важные сигналы владельцу и оператору, готовит безопасные действия и выполняет рискованные команды только после подтверждения.',
      ownerLine: 'Владелец: Какая ситуация сегодня?',
      nexoraLine:
        'Nexora: 4 ПК свободны. Выручка на 12% выше вчерашней. Для VIP-зоны рекомендую вечернее тарифное окно.',
      button: 'Смотреть план помощи',
    },
    experiences: [
      { icon: 'mobile', title: 'Мобильное приложение владельца', text: 'KPI, состояние смены, короткий тренд и голосовое управление Nexora в телефоне владельца.' },
      { icon: 'banner', title: 'Студия shell-баннеров', text: 'Готовьте баннеры для экрана блокировки с логотипом клуба и назначайте их на зоны или все ПК.' },
      { icon: 'timer', title: 'Биллинг-движок', text: 'Тарифные окна, пауза/продолжение, журнал списаний и точный таймер работают через один движок.' },
    ],
    pricing: {
      eyebrow: 'Тарифы',
      title: 'Выберите тариф под формат клуба.',
      cta: 'Выбрать тариф',
      included: 'Что входит',
      notIncluded: 'Нет в Basic',
      proIncludes: 'Отличие Pro',
      everythingIncluded: 'Все возможности Basic также входят в Pro.',
      soonCta: 'Скоро',
      soonLabel: 'Скоро откроется',
      soonText: 'Этот тариф готовится и будет запускаться через пилот с первыми клубами.',
    },
    plans: [
      {
        code: 'basic',
        badge: 'Базовое управление',
        name: 'Basic',
        description: 'Основные функции для оператора, биллинга и контроля владельца.',
        price: '20 000 UZS',
        unit: '1 ПК / месяц',
        included: [
          'Панель оператора и контроль ПК',
          'Биллинг сессий, смены и отчеты',
          'Клиентская база, баланс и платежи',
          'Мобильная KPI-панель владельца',
          'Ручная загрузка shell-баннеров',
        ],
        excluded: [
          'Голосовой помощник Nexora AI',
          'ИИ-баннеры и генерация визуалов клуба',
          'Проактивные уведомления и безопасный автопилот',
          'ИИ-анализ и рекомендации по прибыли',
        ],
      },
      {
        code: 'pro',
        badge: 'ИИ включен',
        name: 'Pro',
        description: 'Для клубов, которым нужны ИИ, автоматизация и премиальный брендинг shell-экранов.',
        price: '35 000 UZS',
        unit: '1 ПК / месяц',
        included: [
          'Все возможности Basic',
          'Голосовой помощник Nexora AI',
          'Проактивные уведомления и безопасный автопилот',
          'ИИ-баннеры и визуальные эскизы клуба',
          'ИИ-анализ и рекомендации по прибыли',
        ],
        excluded: [],
      },
      {
        code: 'growth',
        badge: 'Скоро',
        name: 'Growth',
        description: 'Премиальная система для монетизации, потока клиентов и адаптации под потребности клуба.',
        price: '40 000 UZS',
        unit: '1 ПК / месяц',
        comingSoon: true,
        included: [
          'Инструменты монетизации',
          'Аналитика потока клиентов',
          'Система, адаптирующаяся под ваши потребности',
          'Сценарии и рекомендации для роста клуба',
        ],
        excluded: [],
      },
    ],
    install: {
      eyebrow: 'Заявка на внедрение',
      title: 'Подключим Nexora Cloud к вашему клубу.',
      text: 'Оставьте название клуба, город, количество ПК и контакт. Команда свяжется с вами и согласует план внедрения.',
      steps: ['1. Данные клуба', '2. Выбор тарифа', '3. Демо и установка'],
    },
    form: {
      club: 'Название клуба',
      clubPlaceholder: 'Например: A-ZONE Arena',
      city: 'Город',
      cityPlaceholder: 'Ташкент',
      pcs: 'Количество ПК',
      plan: 'Тариф',
      contact: 'Контакт',
      contactPlaceholder: '+998 или Telegram username',
      message: 'Комментарий',
      messagePlaceholder: 'Когда удобно провести демо? Какая shell-система сейчас используется?',
      submit: 'Отправить заявку',
      sending: 'Отправляется...',
      loadingTitle: 'Заявка отправляется',
      loadingText: 'Передаем данные команде Nexora Cloud.',
      successTitle: 'Спасибо, заявка принята!',
      success: 'С вами скоро свяжется команда Nexora Cloud.',
      errorTitle: 'Заявка не отправлена',
      error: 'Заявка не отправлена. Проверьте контакт и попробуйте снова.',
    },
    contacts: {
      label: 'Прямые контакты Nexora Cloud',
      eyebrow: 'Прямая связь',
      title: 'Свяжитесь с нашей командой напрямую.',
      text: 'Если есть вопросы или нужно согласовать демо, позвоните Абдуллоху или Хумоюну.',
      action: 'Позвонить',
    },
    footer: 'AI, биллинг и shell-платформа для компьютерных клубов.',
  },
  en: {
    brand: 'Nexora Cloud',
    navLabel: 'Landing navigation',
    language: 'Language',
    nav: { platform: 'Platform', ai: 'Nexora AI', pricing: 'Pricing', install: 'Install' },
    demo: 'Request demo',
    hero: {
      eyebrow: 'Gaming club operating system',
      title: 'Turn your gaming club into an AI-managed operating platform.',
      subtitle:
        'Nexora Cloud brings billing, shell, operator control, owner mobile app, and Nexora AI into one modern command center.',
      primary: 'Request installation',
      secondary: 'View pricing',
      boardEyebrow: 'NEXORA OPS LIVE',
      boardStatus: '24 PCs online',
      command: 'Lock idle online PCs and notify the owner.',
      tiles: [
        { label: 'Today revenue', value: '18.4M UZS', meta: '+12% vs yesterday' },
        { label: 'Shift', value: 'Open', meta: 'Operator: Aziz' },
        { label: 'Occupancy', value: '68%', meta: 'VIP zone is high' },
      ],
    },
    signalsLabel: 'Nexora Cloud key signals',
    signals: [
      { label: 'Live control', badge: 'CP', value: '24 PC signal', note: 'Operator screen, PC state, and commands in one place.', tone: 'cyan' },
      { label: 'Owner pulse', badge: 'Mobile', value: 'KPI on phone', note: 'Revenue, shift, and alerts reach the owner instantly.', tone: 'green' },
      { label: 'Nexora AI', badge: 'Pro', value: 'Voice copilot', note: 'Ask a question and the system explains what to do next.', tone: 'blue' },
      { label: 'Billing engine', badge: 'Ledger', value: 'Exact charging', note: 'Every session and pricing window stays traceable.', tone: 'amber' },
    ],
    platform: {
      eyebrow: 'Platform',
      title: 'Operator, owner, and shell work inside one system.',
      text:
        'Every module is tied to real club operations: session start and stop, shifts, payments, banners, owner visibility, and AI recommendations stay connected.',
      visual: {
        core: 'Nexora Core',
        operator: 'Operator',
        operatorText: 'Sessions, payments, and PC control',
        owner: 'Owner',
        ownerText: 'KPI, shifts, and fast decisions',
        shell: 'Shell',
        shellText: 'Lock screen, banners, and commands',
        aiSignal: 'AI recommendation ready',
        billingSignal: 'Billing in real time',
      },
    },
    modules: [
      { icon: 'dashboard', title: 'CP control panel', text: 'PCs, clients, shifts, bookings, reports, and settings organized for daily operator work.' },
      { icon: 'billing', title: 'Sessions and billing', text: 'Pricing windows, pause/resume, final billing, and charge events are tracked clearly.' },
      { icon: 'ai', title: 'Nexora AI', text: 'Voice commands, proactive signals, action plans, and confirmation-based execution.' },
      { icon: 'mobile', title: 'Owner mobile', text: 'KPI, shift status, short trend, and Nexora assistant on the owner phone.' },
      { icon: 'content', title: 'Shell content', text: 'Manage banners, club visuals, and brand assets for shell screens.' },
      { icon: 'pricing', title: 'Dynamic pricing', text: 'The engine is ready for zone pricing by time windows and weekdays.' },
    ],
    featureFlow: {
      eyebrow: 'Nexora ecosystem',
      title: 'Every feature runs inside one live control map.',
      text:
        'The operator sends a command, shell executes it, billing counts precisely, the owner watches on mobile, and Nexora AI recommends the next move.',
      core: 'Nexora Core',
      coreText: 'Real-time flow',
      command: 'One signal moves safely and transparently across the whole club.',
      nodes: [
        { icon: 'dashboard', label: '01 / CP', title: 'Operator panel', text: 'PC state, clients, bookings, and commands.' },
        { icon: 'billing', label: '02 / Billing', title: 'Session billing', text: 'Start/stop, final billing, and payment ledger.' },
        { icon: 'pricing', label: '03 / Pricing', title: 'Dynamic pricing', text: 'Zones, time windows, and weekday rules.' },
        { icon: 'banner', label: '04 / Shell', title: 'Banner studio', text: 'Lock screen banners with the club logo.' },
        { icon: 'mobile', label: '05 / Owner', title: 'Mobile control', text: 'KPI, shift state, trend, and important alerts.' },
        { icon: 'ai', label: '06 / AI', title: 'Nexora assistant', text: 'Voice questions, recommendations, and confirmation.' },
        { icon: 'timer', label: '07 / Time', title: 'Session engine', text: 'Pause, resume, and exact countdown.' },
        { icon: 'money', label: '08 / Money', title: 'Reports and payments', text: 'Revenue, balance, shifts, and reports in one place.' },
      ],
    },
    ai: {
      eyebrow: 'Nexora AI',
      title: 'Not just a chat. A copilot that watches the club and proposes actions.',
      text:
        'Nexora surfaces important signals to owners and operators, prepares safe actions, and keeps risky commands behind confirmation.',
      ownerLine: 'Owner: How is the club doing today?',
      nexoraLine:
        'Nexora: 4 PCs are idle. Revenue is 12% above yesterday. I recommend an evening pricing window for the VIP zone.',
      button: 'View action plan',
    },
    experiences: [
      { icon: 'mobile', title: 'Owner mobile app', text: 'KPI, shift state, short trends, and Nexora voice control on the owner phone.' },
      { icon: 'banner', title: 'Shell banner studio', text: 'Create lock screen banners with the club logo and assign them to zones or all PCs.' },
      { icon: 'timer', title: 'Billing engine', text: 'Pricing windows, pause/resume, charge ledger, and exact countdown run through one engine.' },
    ],
    pricing: {
      eyebrow: 'Pricing',
      title: 'Choose the right plan for your club.',
      cta: 'Choose this plan',
      included: 'Included',
      notIncluded: 'Not in Basic',
      proIncludes: 'Pro difference',
      everythingIncluded: 'Everything in Basic is also included in Pro.',
      soonCta: 'Soon',
      soonLabel: 'Coming soon',
      soonText: 'This plan is being prepared and will be piloted with the first clubs.',
    },
    plans: [
      {
        code: 'basic',
        badge: 'Core control',
        name: 'Basic',
        description: 'Essential tools for operator workflow, billing, and owner visibility.',
        price: '20 000 UZS',
        unit: '1 PC / month',
        included: [
          'Operator panel and PC control',
          'Session billing, shifts, and reports',
          'Client base, balance, and payments',
          'Owner mobile KPI dashboard',
          'Manual shell banner upload',
        ],
        excluded: [
          'Nexora AI voice assistant',
          'AI banner and club visual generation',
          'Proactive alerts and safe autopilot',
          'AI insights and profit recommendations',
        ],
      },
      {
        code: 'pro',
        badge: 'AI included',
        name: 'Pro',
        description: 'For clubs that need AI, automation, and premium shell branding.',
        price: '35 000 UZS',
        unit: '1 PC / month',
        included: [
          'Everything in Basic',
          'Nexora AI voice assistant',
          'Proactive alerts and safe autopilot',
          'AI banner and club visual draft',
          'AI insights and profit recommendations',
        ],
        excluded: [],
      },
      {
        code: 'growth',
        badge: 'Soon',
        name: 'Growth',
        description: 'A premium system for monetization, customer flow, and club-specific adaptation.',
        price: '40 000 UZS',
        unit: '1 PC / month',
        comingSoon: true,
        included: [
          'Monetization tools',
          'Customer flow analytics',
          'A system adapted around your needs',
          'Growth recommendations and scenarios',
        ],
        excluded: [],
      },
    ],
    install: {
      eyebrow: 'Installation request',
      title: 'Let us connect Nexora Cloud to your club.',
      text: 'Leave the club name, city, PC count, and contact details. The team will reach out and align the plan and installation process.',
      steps: ['1. Club details', '2. Plan selection', '3. Demo and install'],
    },
    form: {
      club: 'Club name',
      clubPlaceholder: 'Example: A-ZONE Arena',
      city: 'City',
      cityPlaceholder: 'Tashkent',
      pcs: 'PC count',
      plan: 'Plan',
      contact: 'Contact',
      contactPlaceholder: '+998 or Telegram username',
      message: 'Short note',
      messagePlaceholder: 'When is a good time for demo? What shell system do you use now?',
      submit: 'Send request',
      sending: 'Sending...',
      loadingTitle: 'Sending your request',
      loadingText: 'We are forwarding your details to the Nexora Cloud team.',
      successTitle: 'Thank you, your request is received!',
      success: 'The Nexora Cloud team will contact you shortly.',
      errorTitle: 'Request was not sent',
      error: 'Request was not sent. Check the contact details and try again.',
    },
    contacts: {
      label: 'Nexora Cloud direct contact numbers',
      eyebrow: 'Direct contact',
      title: 'Reach our team directly.',
      text: 'Have a question or want to schedule a demo? Call Abdulloh or Humoyun.',
      action: 'Call now',
    },
    footer: 'AI, billing, and shell management platform for gaming clubs.',
  },
}

const copy = computed(() => translations[locale.value] || translations.uz)
const localizedModules = computed(() => copy.value.modules.map((item) => ({ ...item, icon: iconMap[item.icon] })))
const localizedExperiences = computed(() => copy.value.experiences.map((item) => ({ ...item, icon: iconMap[item.icon] })))
const localizedFeatureNodes = computed(() => copy.value.featureFlow.nodes.map((item) => ({ ...item, icon: iconMap[item.icon] })))

const lead = reactive({
  club: '',
  city: '',
  pcs: '',
  plan: 'pro',
  contact: '',
  message: '',
})

const submitting = ref(false)
const submitState = ref('')
const submitMessage = ref('')
const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms))

async function submitLead() {
  submitting.value = true
  submitState.value = ''
  submitMessage.value = ''
  const minimumLoading = wait(1250)

  const payload = {
    ...lead,
    locale: locale.value,
    pcs: Number(lead.pcs || 0),
    source: 'nexora-landing',
    created_at: new Date().toISOString(),
  }

  try {
    const response = await fetch(leadEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })

    if (!response.ok) throw new Error('Lead endpoint request failed')

    await minimumLoading

    submitState.value = 'success'
    submitMessage.value = copy.value.form.success
    lead.club = ''
    lead.city = ''
    lead.pcs = ''
    lead.plan = 'pro'
    lead.contact = ''
    lead.message = ''
  } catch {
    await minimumLoading
    submitState.value = 'error'
    submitMessage.value = copy.value.form.error
  } finally {
    submitting.value = false
  }
}
</script>
