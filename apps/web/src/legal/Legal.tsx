/**
 * DRAFTS – not legal advice. Must be reviewed by a lawyer before going live (README, docs/legal.md).
 * The salon is the controller; the platform operator is a processor (Art. 28 DSGVO).
 */
import { useSalon } from '../lib/salon';

function DraftBanner() {
  return (
    <p className="notice warn" role="note">
      <strong>Entwurf.</strong> Dieser Text ist eine Vorlage und keine Rechtsberatung. Er muss vor der Veröffentlichung rechtlich geprüft und ergänzt werden.
    </p>
  );
}

export function Impressum() {
  const { profile: p } = useSalon();
  return (
    <main id="main" className="wrap">
      <article className="card">
        <h1>Impressum</h1>
        <DraftBanner />
        <h2>Angaben gemäß § 5 DDG</h2>
        <p>
          {p.legalName}
          <br />
          {p.street}
          <br />
          {p.postalCode} {p.city}
        </p>
        <h2>Kontakt</h2>
        <p>
          Telefon: {p.phoneDisplay}
          <br />
          E-Mail: {p.email}
        </p>
        <h2>Berufsrechtliche Angaben</h2>
        <p>
          Berufsbezeichnung: Friseurin/Friseur (verliehen in Deutschland). Zuständige Kammer: {p.chamber}. Eintragung in der Handwerksrolle: [Nummer ergänzen]. Umsatzsteuer-ID: [ergänzen, falls vorhanden].
        </p>
        <h2>Verbraucherstreitbeilegung</h2>
        <p>Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen. [prüfen]</p>
        <h2>Technischer Betrieb</h2>
        <p>Die Buchungsplattform wird im Auftrag des Salons betrieben von: [Name und Anschrift des Plattformbetreibers ergänzen].</p>
      </article>
    </main>
  );
}

export function Privacy() {
  const { profile: p, config } = useSalon();
  return (
    <main id="main" className="wrap">
      <article className="card">
        <h1>Datenschutzerklärung</h1>
        <DraftBanner />
        <h2>1. Verantwortlicher</h2>
        <p>
          {p.legalName}, {p.street}, {p.postalCode} {p.city}, {p.email}, {p.phoneDisplay}. Die Plattform wird von [Plattformbetreiber] als Auftragsverarbeiter (Art. 28 DSGVO) betrieben.
        </p>
        <h2>2. Welche Daten wir verarbeiten</h2>
        <ul>
          <li>Für eine Terminanfrage: Vorname, Nachname, Telefon und/oder E-Mail, gewählte Leistung und Termin, auf Wunsch die gewünschte Mitarbeiterin bzw. der gewünschte Mitarbeiter sowie freiwillige Hinweise zur Haarbehandlung. Ihr Alter und Ausweisdaten fragen wir nicht ab.</li>
          <li>Bei Leistungen mit Ausfallgebühr (Balayage): Ihre Zustimmung mit Zeitpunkt und Wortlaut.</li>
          <li>Nur mit Ihrer Einwilligung: Ihr Geburtsmonat (nicht das Geburtsdatum) für den Geburtstagsrabatt.</li>
          <li>Kundenkarte im Salon (nur für das Team sichtbar): Ihre Termine (vergangene und kommende), Kontaktdaten sowie Notizen des Teams zur Behandlung, z. B. verwendete Farben und Mengen.</li>
          <li>Nur mit Ihrer ausdrücklichen, schriftlichen Einwilligung im Salon: Angaben zu Allergien und Unverträglichkeiten (Gesundheitsdaten). Sie können die Einwilligung jederzeit widerrufen; die Angaben werden dann gelöscht.</li>
          <li>Nachrichten des Salons zu Ihrer Anfrage (z. B. eine Notiz bei Bestätigung oder Rückfrage).</li>
          <li>Technisch notwendige Server-Protokolle (IP-Adresse kurzzeitig zur Missbrauchsabwehr; sie wird nicht dauerhaft gespeichert).</li>
        </ul>
        <h2>3. Zwecke und Rechtsgrundlagen</h2>
        <ul>
          <li>Terminvereinbarung, Bestätigung, Erinnerung und Änderungen: Art. 6 Abs. 1 lit. b DSGVO (Vertrag bzw. vorvertragliche Maßnahmen).</li>
          <li>Kundenkarte mit Terminhistorie und Behandlungsnotizen (z. B. Farbrezeptur), damit wir Ihre Behandlung gleichbleibend fortführen können: Art. 6 Abs. 1 lit. b und lit. f DSGVO (berechtigtes Interesse an einer fachgerechten Behandlung).</li>
          <li>Allergien und Unverträglichkeiten: Art. 9 Abs. 2 lit. a DSGVO (ausdrückliche Einwilligung).</li>
          <li>Geburtstagsangebot (eine E-Mail pro Jahr): Art. 6 Abs. 1 lit. a DSGVO (Einwilligung), jederzeit widerruflich über den Abmeldelink.</li>
          <li>Missbrauchsabwehr (Anfragebegrenzung, Rechenaufgabe ohne Drittanbieter): Art. 6 Abs. 1 lit. f DSGVO.</li>
        </ul>
        <h2>4. Empfänger</h2>
        <p>Hosting und E-Mail-Versand durch Dienstleister mit Sitz/Servern in der EU auf Grundlage von Auftragsverarbeitungsverträgen: [Anbieter ergänzen]. Keine Weitergabe zu Werbezwecken.</p>
        <h2>5. Speicherdauer</h2>
        <p>Kundendaten einschließlich der Kundenkarte werden 12 Monate nach dem letzten Termin anonymisiert, sofern keine gesetzliche Aufbewahrungspflicht besteht oder eine offene Forderung (Ausfallgebühr) bis zu ihrer Verjährung aufbewahrt werden muss. Versandprotokolle von E-Mails werden nach 30 Tagen gelöscht.</p>
        <h2>6. Cookies und lokale Speicherung</h2>
        <p>
          Für Kundinnen und Kunden setzen wir keine Cookies und kein Tracking ein. Im Browser gespeichert werden nur Ihre Einstellungen (Sprache, Textgröße, hell/dunkel, Kontrast, Bewegung) und ein Hinweis, dass das Logo-Intro bereits gezeigt wurde – auf Ihren Wunsch und nur auf Ihrem Gerät; sie werden nicht an uns übertragen (§ 25 Abs. 2 Nr. 2 TDDDG). Ein Cookie-Banner ist daher nicht erforderlich. Für Mitarbeitende wird ein technisch notwendiges Sitzungs-Cookie verwendet.
        </p>
        <h2>7. Google Kalender</h2>
        <p>Nur wenn Sie auf „Google Kalender“ klicken, öffnet sich eine Seite von Google mit den Termindaten. Vorher werden keine Daten an Google übermittelt.</p>
        <h2>8. Minderjährige</h2>
        <p>Für Minderjährige verarbeiten wir dieselben, minimalen Daten. Das Geburtstagsangebot (Einwilligung) ist erst ab 16 Jahren möglich (Art. 8 DSGVO); bei der Anmeldung wird dies bestätigt.</p>
        <h2>9. Ihre Rechte</h2>
        <p>Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit, Widerspruch und Widerruf erteilter Einwilligungen (Art. 15–21 DSGVO). Wenden Sie sich an {p.email}. Sie haben das Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde, z. B. der Behörde Ihres Bundeslandes.</p>
        <p className="muted small">Stand: Dezember 2026 (Version privacy-v3).</p>
        <p className="muted small">Zeitzone der Termine: {config.timeZone}.</p>
      </article>
    </main>
  );
}

/** Erklärung zur Barrierefreiheit (D-074) – template; BFSG scope for the operator is an open legal question (docs/legal.md). */
export function Accessibility() {
  const { profile: p } = useSalon();
  return (
    <main id="main" className="wrap">
      <article className="card">
        <h1>Erklärung zur Barrierefreiheit</h1>
        <DraftBanner />
        <p>Wir möchten, dass alle Menschen online einen Termin bei {p.name} anfragen und verwalten können – auch mit Bildschirmleser, nur mit der Tastatur, mit Vergrößerung oder hohem Kontrast.</p>
        <h2>Stand der Vereinbarkeit</h2>
        <p>Die Buchungsseiten wurden nach den Web Content Accessibility Guidelines (WCAG) 2.2, Konformitätsstufe AA, bzw. der Norm EN 301 549 gestaltet. Nach unserer Einschätzung sind sie weitgehend vereinbar.</p>
        <h2>So prüfen wir</h2>
        <ul>
          <li>Automatische Prüfungen (axe) bei jeder Änderung, auf Smartphone- und Desktop-Größe, in allen Farbschemata.</li>
          <li>Kontrastprüfung aller Farbkombinationen (Text mindestens 4,5 : 1).</li>
          <li>Bedienung ohne Maus, sichtbarer Fokus, Schaltflächen mindestens 44 Pixel groß.</li>
        </ul>
        <h2>Hilfen auf der Seite</h2>
        <ul>
          <li>„Ansicht“: Textgröße 100 / 125 / 150 %, hell oder dunkel, hoher Kontrast, weniger Bewegung, Sprache.</li>
          <li>Termine auch als Liste statt Kalender; Zeiten und Daten werden ausgeschrieben.</li>
        </ul>
        <h2>Bekannte Einschränkungen</h2>
        <ul>
          <li>Eine Prüfung mit Bildschirmlesern durch Betroffene steht noch aus.</li>
          <li>Texte, die der Salon selbst einträgt (z. B. Beschreibungen auf der Startseite), werden nicht automatisch auf Verständlichkeit geprüft.</li>
        </ul>
        <h2>Barriere melden</h2>
        <p>Wenn Sie auf eine Barriere stoßen oder Hilfe bei der Buchung brauchen, erreichen Sie uns telefonisch unter {p.phoneDisplay} oder per E-Mail an {p.email}. Wir buchen Ihren Termin auch gern direkt für Sie.</p>
        <h2>Durchsetzung</h2>
        <p>Wenn Sie mit unserer Antwort nicht zufrieden sind, können Sie sich an die Marktüberwachungsstelle der Länder für die Barrierefreiheit von Produkten und Dienstleistungen (MLBF) wenden. [Zuständigkeit und Kontakt prüfen]</p>
        <p className="muted small">Erstellt: Dezember 2026.</p>
      </article>
    </main>
  );
}
